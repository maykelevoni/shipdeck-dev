# Getting Started

You just got ShipDeck -- let's get you up and running.

This guide walks you through cloning the project, connecting the services it depends on, and launching your local dev server. By the end, you will have a fully working SaaS app with authentication, a database, payments, email, and analytics -- all running on your machine.

---

## Prerequisites

Before you begin, make sure you have these installed:

| Tool | Version | How to check |
|------|---------|--------------|
| **Node.js** | 18 or higher | `node -v` |
| **Bun** | Latest | `bun -v` (install at [bun.sh](https://bun.sh)) |
| **Git** | Any recent version | `git -v` |
| **Code editor** | VS Code recommended | -- |

You do not need accounts for the third-party services yet. You will create them in Step 2.

---

## Step 1: Clone and Install

Clone the repository and install dependencies:

```bash
git clone https://github.com/your-username/shipdeck.git my-saas-app
cd my-saas-app
bun install
```

Then copy the environment template:

```bash
cp .env.local.example .env.local
```

You will fill in `.env.local` over the next step. Open it in your editor now so you can paste values as you go.

---

## Step 2: Set Up Services

ShipDeck connects to five services. Each one has a free tier that is more than enough for development. Work through them in order -- it takes about 10 minutes total.

### 2.1 Clerk (Authentication)

Clerk handles sign-up, sign-in, and user management. Your users get email/password and social login out of the box.

1. Go to [clerk.com](https://clerk.com) and create a free account
2. Create a new application (pick any sign-in methods you want)
3. In the Clerk dashboard, go to **API Keys**
4. Copy these values into your `.env.local`:

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your-key-here
CLERK_SECRET_KEY=sk_test_your-key-here
```

5. For the webhook (needed to sync new users to your database):
   - Go to **Webhooks** in the Clerk dashboard
   - Add an endpoint: `https://your-domain.com/api/webhooks/clerk`
   - For local development, you can skip this or use a tunneling tool like [ngrok](https://ngrok.com)
   - Subscribe to the `user.created` event
   - Copy the signing secret:

```bash
CLERK_WEBHOOK_SECRET=whsec_your-secret-here
```

The sign-in and sign-up URLs are already set for you. Leave them as-is:

```bash
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
```

### 2.2 Neon (Database)

Neon is a serverless PostgreSQL database. ShipDeck uses it with Drizzle ORM for type-safe queries.

1. Go to [neon.tech](https://neon.tech) and create a free account
2. Create a new project (any region works, pick one close to you)
3. On the project dashboard, copy the connection string
4. Paste it into your `.env.local`:

```bash
DATABASE_URL=postgresql://user:password@ep-cool-name-123456.us-east-2.aws.neon.tech/neondb?sslmode=require
```

Make sure the connection string ends with `?sslmode=require`. Neon usually includes this by default, but double-check.

### 2.3 Stripe (Payments)

Stripe handles checkout and payment processing. You will work in test mode so no real money is involved.

1. Go to [stripe.com](https://stripe.com) and create an account
2. Make sure **Test mode** is toggled on (top-right of the dashboard)
3. Go to **Developers > API keys** and copy both keys:

```bash
STRIPE_SECRET_KEY=sk_test_your-key-here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your-key-here
```

4. Create a product for your SaaS:
   - Go to **Products** and click **Add product**
   - Set a name and a one-time price (e.g., $99)
   - After saving, click the product, find the **Price ID** (starts with `price_`), and copy it:

```bash
NEXT_PUBLIC_STRIPE_PRICE_ID=price_your-price-id-here
```

5. Set up the Stripe webhook:
   - Go to **Developers > Webhooks**
   - Click **Add endpoint**
   - URL: `https://your-domain.com/api/webhooks/stripe`
   - Events to listen for: `checkout.session.completed`
   - Copy the webhook signing secret:

```bash
STRIPE_WEBHOOK_SECRET=whsec_your-secret-here
```

For local development, you can use the [Stripe CLI](https://stripe.com/docs/stripe-cli) instead:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

The CLI will print a webhook signing secret -- use that in your `.env.local`.

### 2.4 Resend (Email)

Resend sends transactional emails like welcome messages and purchase confirmations. ShipDeck includes React Email templates that work with it.

1. Go to [resend.com](https://resend.com) and create a free account
2. Go to **API Keys** and create a new key
3. Copy it into your `.env.local`:

```bash
RESEND_API_KEY=re_your-key-here
```

4. Set the "from" address. During development, you can use Resend's sandbox domain:

```bash
RESEND_FROM_EMAIL=onboarding@resend.dev
```

Later, when you deploy, you will verify your own domain in Resend and update this to something like `hello@yourdomain.com`.

### 2.5 PostHog (Analytics)

PostHog gives you product analytics, event tracking, and feature flags. ShipDeck's PostHog provider is already wired up -- you just need an API key.

1. Go to [posthog.com](https://posthog.com) and create a free account
2. Create a new project
3. Find your **Project API Key** in **Settings > Project > API Key**
4. Copy it into your `.env.local`:

```bash
NEXT_PUBLIC_POSTHOG_KEY=phc_your-key-here
```

5. Set your region (`us` or `eu`, depending on where you created the project):

```bash
NEXT_PUBLIC_POSTHOG_REGION=us
```

### 2.6 Sentry (Optional -- Error Monitoring)

Sentry catches runtime errors and performance issues. It is optional for local development but recommended for production.

1. Go to [sentry.io](https://sentry.io) and create a free account
2. Create a new project (select **Next.js** as the platform)
3. Copy the DSN from **Settings > Projects > [your project] > Client Keys**:

```bash
NEXT_PUBLIC_SENTRY_DSN=https://examplePublicKey@o0.ingest.sentry.io/0
```

If you skip Sentry for now, just leave this line commented out or empty. The app will work fine without it.

---

## Step 3: Set Up the Database

Now that your `DATABASE_URL` is configured, push the schema to Neon:

```bash
bun run db:push
```

This creates all the tables ShipDeck needs (users, purchases, notifications, and more). You should see output confirming each table was created.

If you want to explore your database visually, you can also run:

```bash
bun run db:studio
```

This opens Drizzle Studio, a browser-based UI for browsing your tables and data.

---

## Step 4: Run It

Start the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You should see the ShipDeck landing page.

---

## Verify It Works

Walk through this checklist to confirm everything is connected:

- [ ] **Landing page loads** -- Visit `http://localhost:3000` and see the homepage
- [ ] **Sign-up works** -- Click the sign-up link and create an account through Clerk
- [ ] **Dashboard loads** -- After signing in, visit `http://localhost:3000/dashboard`
- [ ] **Database connected** -- Your user appears in the dashboard (Clerk syncs to the database via webhook or on first protected page visit)
- [ ] **Stripe checkout** -- If you set up the webhook, test a purchase with card number `4242 4242 4242 4242` (any future expiry, any CVC)
- [ ] **Analytics recording** -- Check your PostHog dashboard for pageview events

If something is not working, check the terminal where `bun run dev` is running -- error messages will point you to the misconfigured service.

### Common Issues

| Problem | Fix |
|---------|-----|
| Database connection fails | Make sure `DATABASE_URL` ends with `?sslmode=require` and your Neon project is active |
| Clerk sign-in page is blank | Check that `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` is set correctly |
| Stripe checkout fails | Confirm you are using test-mode keys (`sk_test_`, `pk_test_`) and that the Price ID exists |
| Emails not arriving | Verify `RESEND_API_KEY` is correct; check your spam folder |
| Webhook signature errors | Make sure the webhook secret matches exactly -- no extra spaces or newlines |

---

## What's Next?

You are up and running. Here is where to go from here:

- **[Tutorial](./TUTORIAL.md)** -- Build your first feature on ShipDeck step by step
- **[Architecture](./ARCHITECTURE.md)** -- Understand how the codebase is organized
- **[Codebase](./CODEBASE.md)** -- Quick-reference patterns for common tasks
- **Deploy to Vercel** -- Push to GitHub, import into [Vercel](https://vercel.com), add your env vars, and ship it

Happy building.
