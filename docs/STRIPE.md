# Payments

Stripe handles all payment processing for your app -- checkout, receipts, refunds, and customer management -- so you never touch raw credit card data.

> If you followed the Getting Started guide, basic setup is already done. Your Stripe keys are in `.env.local` and the webhook endpoint is configured.

---

## How the Payment Flow Works

Your app uses a buy-before-login flow. Here is what happens when someone pays:

```
1. User clicks "Buy" on your landing page
2. Your app calls POST /api/checkout
3. Stripe creates a checkout session and returns a URL
4. User is redirected to Stripe's hosted checkout page
5. User pays with their card
6. Stripe redirects user to /sign-up?purchase=success
7. Stripe sends a webhook to /api/webhooks/stripe
8. Your webhook handler:
   a. Finds or creates a Clerk account for the buyer's email
   b. Records the purchase in your database
   c. Sends a receipt email and welcome email (if new user)
```

The key point: your webhook does the heavy lifting. It is the source of truth for whether a payment actually went through.

---

## Common Tasks

### Change Your Product or Price

1. Go to your [Stripe Dashboard](https://dashboard.stripe.com) -> **Products**
2. Edit your existing product or create a new one
3. Copy the **Price ID** (starts with `price_`)
4. Update your `.env.local`:

```bash
# .env.local
NEXT_PUBLIC_STRIPE_PRICE_ID=price_your_new_price_id
```

The checkout route (`app/api/checkout/route.ts`) reads this price ID automatically. No code changes needed.

### Test a Payment

Use Stripe's test card numbers. Your app must be using test keys (`sk_test_` and `pk_test_`).

| Card Number | What happens |
|-------------|-------------|
| `4242 4242 4242 4242` | Payment succeeds |
| `4000 0000 0000 0002` | Card is declined |
| `4000 0025 0000 3155` | Requires 3D Secure authentication |
| `4000 0000 0000 9995` | Insufficient funds |

Use any future expiration date and any 3-digit CVC.

To test the full webhook flow locally, you need the Stripe CLI:

```bash
# Install the Stripe CLI
brew install stripe/stripe-cli/stripe

# Log in to your Stripe account
stripe login

# Forward webhooks to your local dev server
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

The CLI will print a webhook signing secret (`whsec_...`). Add it to your `.env.local`:

```bash
# .env.local
STRIPE_WEBHOOK_SECRET=whsec_your_local_signing_secret
```

Now when you complete a test checkout, the webhook will fire against your local server.

### Check if a User Has Paid

Query the `purchases` table for a completed purchase.

```typescript
// lib/purchases.ts
import { db } from "@/db";
import { purchases } from "@/db/schema/purchases";
import { eq, and } from "drizzle-orm";

export async function hasUserPurchased(clerkId: string): Promise<boolean> {
  const result = await db
    .select({ id: purchases.id })
    .from(purchases)
    .where(
      and(
        eq(purchases.clerkId, clerkId),
        eq(purchases.status, "completed")
      )
    )
    .limit(1);

  return result.length > 0;
}
```

### Open the Customer Portal

The customer portal lets your users view their payment history and manage billing. The API route at `app/api/portal/route.ts` handles creating the portal session.

```typescript
// components/billing-button.tsx
"use client";
import { useState } from "react";

export function ManageBillingButton() {
  const [loading, setLoading] = useState(false);

  const openPortal = async () => {
    setLoading(true);
    const res = await fetch("/api/portal", { method: "POST" });
    const { url } = await res.json();
    window.location.href = url;
  };

  return (
    <button onClick={openPortal} disabled={loading}>
      {loading ? "Loading..." : "Manage Billing"}
    </button>
  );
}
```

The portal route requires authentication -- only signed-in users can access their billing.

### Handle Refunds

Refunds are initiated from the [Stripe Dashboard](https://dashboard.stripe.com/payments) (click a payment, then "Refund"). To track refund status in your database, add the `charge.refunded` event to your webhook and update the purchase status:

```typescript
// Add this case to app/api/webhooks/stripe/route.ts
case "charge.refunded": {
  const charge = event.data.object as Stripe.Charge;
  const paymentIntentId = charge.payment_intent as string;

  await db
    .update(purchases)
    .set({
      status: "refunded",
      updatedAt: new Date(),
    })
    .where(eq(purchases.stripePaymentIntentId, paymentIntentId));

  break;
}
```

---

## Webhook Events Explained

Your webhook handler (`app/api/webhooks/stripe/route.ts`) processes these events:

| Event | When it fires | What your app does |
|-------|--------------|-------------------|
| `checkout.session.completed` | Customer finishes checkout | Creates Clerk user (if new), records purchase, sends receipt + welcome emails |
| `customer.subscription.created` | New subscription starts | Saves subscription to database |
| `customer.subscription.updated` | Plan change, renewal, etc. | Updates subscription status and period |
| `customer.subscription.deleted` | Subscription is canceled | Marks subscription as `"canceled"` |
| `invoice.paid` | Recurring invoice is paid | Logged (extend as needed) |
| `invoice.payment_failed` | Recurring payment fails | Marks subscription as `"past_due"` |

All webhook requests are verified using the `STRIPE_WEBHOOK_SECRET` to ensure they genuinely come from Stripe.

---

## Going Live Checklist

When you are ready to accept real payments:

- [ ] Switch from test keys to live keys in your production environment
  ```bash
  STRIPE_SECRET_KEY=sk_live_...
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
  ```
- [ ] Create your product and price in **live mode** (test mode products do not carry over)
- [ ] Update `NEXT_PUBLIC_STRIPE_PRICE_ID` with the live price ID
- [ ] Add a production webhook endpoint in Stripe Dashboard -> Webhooks
  - URL: `https://your-domain.com/api/webhooks/stripe`
  - Events: `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.paid`, `invoice.payment_failed`
- [ ] Copy the live webhook signing secret to `STRIPE_WEBHOOK_SECRET`
- [ ] Configure the [Customer Portal](https://dashboard.stripe.com/settings/billing/portal) in Stripe settings
- [ ] Do one real transaction with a small amount to verify the full flow
- [ ] Verify receipt emails are sending correctly

---

## Troubleshooting

**Webhook signature verification fails**
Make sure `STRIPE_WEBHOOK_SECRET` in your `.env.local` matches the signing secret from Stripe. For local development, use the secret printed by `stripe listen`. For production, use the secret from the webhook endpoint in your Stripe Dashboard.

**Checkout redirects to Stripe's live mode (or vice versa)**
Your publishable key determines which mode is used. `pk_test_` keys use test mode, `pk_live_` keys use live mode. Make sure your environment variables match.

**"Price ID invalid" error**
The price ID must exist in the same mode (test/live) as your API keys. Test mode prices start with `price_` and only work with `sk_test_` keys.

**Customer portal returns a 404 or error**
The user must have a Stripe customer record. The portal route creates one automatically if needed, but make sure the user is signed in (the route checks authentication).

**Webhook works locally but not in production**
Check that your production webhook URL is correct in the Stripe Dashboard and that the signing secret matches. Also verify your production server can receive POST requests at `/api/webhooks/stripe`.

---

## Resources

- [Stripe Docs](https://stripe.com/docs)
- [Stripe Test Cards](https://stripe.com/docs/testing#cards)
- [Stripe CLI](https://stripe.com/docs/stripe-cli)
- [Stripe Customer Portal](https://stripe.com/docs/customer-management/portal-deep-dive)
