---
name: stripe
description: Help with Stripe payment integration in Next.js projects. Use when implementing checkout flows, subscriptions, webhooks, customer portal, or debugging payment issues.
allowed-tools: Read, Glob, Grep, Write, Edit, Bash, WebSearch
---

# Stripe Integration Helper

**This boilerplate already has Stripe integrated.**

**Current implementation:**
- `app/api/checkout/route.ts` - Stripe checkout session creation
- `app/api/webhooks/stripe/route.ts` - Payment events → confirmation email
- `app/api/portal/route.ts` - Stripe customer portal

---

## Task Tracking

When implementing Stripe, track these tasks in `tasks.md`:

1. Install dependencies (`stripe`, `@stripe/stripe-js`)
2. Add environment variables to `.env.local`
3. Create Stripe server client (`lib/stripe.ts`)
4. Create checkout API route
5. Create webhook handler
6. Create customer portal route
7. Add webhook signature verification
8. Test checkout flow end-to-end
9. Move to `[~] TESTING` and verify

---

## Quick Setup

### Installation

```bash
bun add stripe @stripe/stripe-js
```

### Environment Variables

```bash
# Server-side (secret)
STRIPE_SECRET_KEY="sk_live_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Client-side (publishable)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_..."
```

---

## Common Tasks

### 1. Create Checkout Session

```typescript
// app/api/checkout/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { priceId } = await request.json();

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
    customer_email: user.email,
  });

  return NextResponse.json({ url: session.url });
}
```

### 2. Webhook Handler

```typescript
// app/api/webhooks/stripe/route.ts
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    // Handle successful payment
  }

  return NextResponse.json({ received: true });
}
```

---

## Testing Checklist

Before marking as `[x] READY`, verify:

- [ ] Checkout creates a Stripe session
- [ ] Webhook receives events correctly
- [ ] Customer portal is accessible
- [ ] Test card payments process correctly
