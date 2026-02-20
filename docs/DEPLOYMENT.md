# Deployment Guide

Ready to go live? Here's how to deploy ShipDeck to production, configure your environment, set up webhooks, and connect a custom domain.

---

## 1. Deploy to Vercel

Vercel is the recommended platform for ShipDeck. It handles builds, serverless functions, and edge middleware out of the box.

### Step 1: Connect Your Repository

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub (or GitLab/Bitbucket) repository
3. Vercel will auto-detect the Next.js framework

### Step 2: Configure the Project

On the project settings screen:

- **Framework Preset**: Next.js (auto-detected)
- **Root Directory**: `.` (default)
- **Build Command**: `next build` (default)
- **Output Directory**: `.next` (default)
- **Install Command**: `bun install`

### Step 3: Add Environment Variables

Before deploying, add all of your production environment variables. Click "Environment Variables" and add each one. See the [Production Environment Variables](#2-production-environment-variables) section below for the full list.

### Step 4: Deploy

Click "Deploy". Vercel will build and deploy your app. You will get a `.vercel.app` URL immediately.

After the first deploy, every push to your `main` branch will trigger a production deployment automatically. Pull requests get preview deployments.

---

## 2. Production Environment Variables

Here is every environment variable you need, where to get the production value, and what to watch out for.

### App Configuration

| Variable | Production Value | Where to Get It |
|----------|-----------------|-----------------|
| `NEXT_PUBLIC_APP_URL` | `https://yourdomain.com` | Your production URL (no trailing slash) |
| `NEXT_PUBLIC_SITE_URL` | `https://yourdomain.com` | Same as above |

### Clerk (Authentication)

| Variable | Production Value | Where to Get It |
|----------|-----------------|-----------------|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | `pk_live_...` | [Clerk Dashboard](https://dashboard.clerk.com) > Your app > API Keys |
| `CLERK_SECRET_KEY` | `sk_live_...` | Same page as above |
| `NEXT_PUBLIC_CLERK_FRONTEND_API_URL` | `your-app.clerk.accounts.dev` | Clerk Dashboard > Your app > Settings |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | `/sign-in` | Same as development |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | `/sign-up` | Same as development |
| `CLERK_WEBHOOK_SECRET` | `whsec_...` | Clerk Dashboard > Webhooks (see [Set Up Production Webhooks](#3-set-up-production-webhooks)) |

**Important**: Clerk has separate Development and Production instances. Switch to your **Production** instance in the Clerk dashboard to get live keys. Development keys (`pk_test_`, `sk_test_`) will not work in production.

### Neon (Database)

| Variable | Production Value | Where to Get It |
|----------|-----------------|-----------------|
| `DATABASE_URL` | `postgresql://user:pass@ep-xxx.aws.neon.tech/dbname` | [Neon Console](https://console.neon.tech) > Your project > Connection Details |

**Tip**: Use a separate Neon project (or branch) for production. Do not share the same database between development and production.

After your first production deploy, run the schema push against your production database:

```bash
DATABASE_URL="your_production_url" bun run db:push
```

### Stripe (Payments)

| Variable | Production Value | Where to Get It |
|----------|-----------------|-----------------|
| `STRIPE_SECRET_KEY` | `sk_live_...` | [Stripe Dashboard](https://dashboard.stripe.com/apikeys) (toggle off "Test mode") |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | `pk_live_...` | Same page as above |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` | Stripe Dashboard > Webhooks > Your endpoint > Signing secret |
| `NEXT_PUBLIC_STRIPE_PRICE_ID` | `price_...` | Stripe Dashboard > Products > Your product > Price ID |

**Important**: Stripe test keys (`sk_test_`, `pk_test_`) and live keys (`sk_live_`, `pk_live_`) are completely separate. Test mode charges are not real. Make sure you:

1. Toggle off "Test mode" in the Stripe dashboard
2. Create your product and price in **live mode**
3. Copy the live price ID into `NEXT_PUBLIC_STRIPE_PRICE_ID`
4. Set up a new webhook endpoint for production (see below)

### PostHog (Analytics)

| Variable | Production Value | Where to Get It |
|----------|-----------------|-----------------|
| `NEXT_PUBLIC_POSTHOG_KEY` | `phc_...` | [PostHog](https://app.posthog.com) > Project Settings > Project API Key |
| `NEXT_PUBLIC_POSTHOG_REGION` | `us` or `eu` | Depends on which region you chose when creating your PostHog project |

### Sentry (Error Monitoring)

| Variable | Production Value | Where to Get It |
|----------|-----------------|-----------------|
| `NEXT_PUBLIC_SENTRY_DSN` | `https://xxx.ingest.sentry.io/xxx` | [Sentry](https://sentry.io) > Settings > Projects > Client Keys (DSN) |

### Resend (Email)

| Variable | Production Value | Where to Get It |
|----------|-----------------|-----------------|
| `RESEND_API_KEY` | `re_...` | [Resend](https://resend.com) > API Keys |
| `RESEND_FROM_EMAIL` | `hello@yourdomain.com` | Must be from a verified domain in Resend |

**Important**: To send emails from your own domain (not `onboarding@resend.dev`), you need to verify your domain in Resend by adding DNS records. Do this before going live.

### Vercel Blob (File Storage)

| Variable | Production Value | Where to Get It |
|----------|-----------------|-----------------|
| `BLOB_READ_WRITE_TOKEN` | `vercel_blob_rw_...` | [Vercel Dashboard](https://vercel.com/dashboard) > Storage > Create Blob Store |

### AI Integration (Optional)

| Variable | Production Value | Where to Get It |
|----------|-----------------|-----------------|
| `OPENAI_API_KEY` | `sk-...` | [OpenAI](https://platform.openai.com/api-keys) |
| `ANTHROPIC_API_KEY` | `sk-ant-...` | [Anthropic Console](https://console.anthropic.com) |

---

## 3. Set Up Production Webhooks

Webhooks let Stripe and Clerk notify your app when events happen (payments, user sign-ups, etc.). You need to create new webhook endpoints pointing to your production URL.

### Stripe Webhook

1. Go to [Stripe Dashboard > Webhooks](https://dashboard.stripe.com/webhooks)
2. Make sure you are in **live mode** (not test mode)
3. Click "Add endpoint"
4. Set the endpoint URL to:

```
https://yourdomain.com/api/webhooks/stripe
```

5. Select these events:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.paid`
   - `invoice.payment_failed`

6. Click "Add endpoint"
7. Copy the **Signing secret** (starts with `whsec_`)
8. Add it to Vercel as `STRIPE_WEBHOOK_SECRET`

### Clerk Webhook

1. Go to [Clerk Dashboard](https://dashboard.clerk.com) > Your app > **Production** instance > Webhooks
2. Click "Add Endpoint"
3. Set the endpoint URL to:

```
https://yourdomain.com/api/webhooks/clerk
```

4. Subscribe to these events:
   - `user.created`
   - `user.updated`
   - `user.deleted`

5. Click "Create"
6. Copy the **Signing Secret** (starts with `whsec_`)
7. Add it to Vercel as `CLERK_WEBHOOK_SECRET`

### Verify Webhooks Are Working

After deploying with the webhook secrets set:

1. **Stripe**: Go to your webhook endpoint in the Stripe dashboard and click "Send test webhook". Choose `checkout.session.completed` and send it. Check that the response shows `200`.
2. **Clerk**: Create a test user in Clerk. Check your Neon database to confirm the user was synced.

---

## 4. Custom Domain

### Step 1: Add the Domain in Vercel

1. Go to your Vercel project > Settings > Domains
2. Enter your domain (e.g., `yourdomain.com`)
3. Vercel will show you the DNS records to add

### Step 2: Configure DNS Records

Add these records at your DNS provider (Cloudflare, Namecheap, etc.):

| Type | Name | Value |
|------|------|-------|
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

If you are using a subdomain like `app.yourdomain.com`, add a single CNAME:

| Type | Name | Value |
|------|------|-------|
| CNAME | `app` | `cname.vercel-dns.com` |

DNS changes can take up to 48 hours to propagate, but usually take a few minutes.

### Step 3: Update Your Environment Variables

After the domain is connected, update these variables in Vercel:

```
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

### Step 4: Update Clerk Allowed Origins

1. Go to [Clerk Dashboard](https://dashboard.clerk.com) > Your app > Production > Settings
2. Add `https://yourdomain.com` to the allowed origins / redirect URLs
3. Make sure sign-in and sign-up redirect URLs point to your custom domain

### Step 5: Update Webhook URLs

If you set up webhooks before adding your custom domain, update both Stripe and Clerk webhook endpoints to use the new domain:

- Stripe: `https://yourdomain.com/api/webhooks/stripe`
- Clerk: `https://yourdomain.com/api/webhooks/clerk`

### Step 6: Redeploy

Trigger a redeployment in Vercel (Settings > Deployments > Redeploy) so the new environment variables take effect.

---

## 5. Post-Deploy Checklist

Run through this checklist after your first production deployment to make sure everything works.

### Landing Page

- [ ] Landing page loads at your domain
- [ ] All sections render correctly (hero, features, pricing, FAQ)
- [ ] Navigation links work (Features, Pricing anchor links)
- [ ] Footer links are correct

### Authentication

- [ ] "Sign up" flow works (creates account, redirects to dashboard)
- [ ] "Sign in" flow works (existing users can log in)
- [ ] Dashboard is protected (visiting `/dashboard` while logged out redirects to sign-in)
- [ ] User appears in your Neon database after signing up

### Checkout & Payments

- [ ] Clicking the purchase button creates a Stripe checkout session
- [ ] Completing a test purchase (use [Stripe test cards](https://docs.stripe.com/testing#cards) if still in test mode) records the purchase
- [ ] Purchase appears in your Neon `purchases` table
- [ ] Customer receives a receipt email

### Webhooks

- [ ] Stripe webhook endpoint returns `200` (check Stripe dashboard > Webhooks > Recent deliveries)
- [ ] Clerk webhook endpoint returns `200` (check Clerk dashboard > Webhooks > Logs)
- [ ] New user sign-ups sync to your database via the Clerk webhook
- [ ] Completed purchases sync via the Stripe webhook

### Email

- [ ] Welcome email sends on sign-up
- [ ] Purchase receipt email sends after checkout
- [ ] Emails come from your verified domain (not `onboarding@resend.dev`)

### Analytics

- [ ] PostHog receives events (check [PostHog dashboard](https://app.posthog.com) > Activity)
- [ ] Page views are tracked
- [ ] Custom events fire as expected

### Error Monitoring

- [ ] Sentry captures errors (trigger a test error to verify)
- [ ] Source maps are uploaded (check Sentry > Settings > Source Maps)

---

## 6. Troubleshooting

### Build Fails on Vercel

**"Module not found"**: Make sure all dependencies are in `package.json`. Run `bun install` locally to verify. Vercel installs dependencies fresh on each build.

**"DATABASE_URL environment variable is not set"**: You are missing the `DATABASE_URL` environment variable in Vercel. Go to Settings > Environment Variables and add it for the Production environment.

**TypeScript errors**: Run `bun run build` locally first to catch type errors before pushing.

### Authentication Not Working

**Sign-in redirects to a blank page**: Check that `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` uses the production key (`pk_live_`), not a test key. Also verify your domain is added to Clerk's allowed origins.

**"Clerk: auth() was called but Clerk can't detect usage of clerkMiddleware()"**: Your `middleware.ts` file might not be at the project root, or the middleware matcher is not catching the route. Verify the file exists at `/middleware.ts` and the matcher pattern includes your routes.

### Stripe Checkout Fails

**"No such price"**: Your `NEXT_PUBLIC_STRIPE_PRICE_ID` references a price from test mode, but your `STRIPE_SECRET_KEY` is a live key (or vice versa). Both must be from the same mode.

**Checkout redirects back with `?canceled=true`**: The user cancelled the checkout. This is normal behavior -- the cancel URL is set in `app/api/checkout/route.ts`:

```typescript
cancel_url: `${appUrl}/?canceled=true#pricing`,
```

### Webhooks Return 401 or 500

**401 "Invalid signature"**: The webhook secret in your environment variables does not match the one in Stripe/Clerk. Copy the signing secret again from the webhook endpoint page and update your Vercel environment variable. Then redeploy.

**500 "Webhook not configured"**: The `STRIPE_WEBHOOK_SECRET` or `CLERK_WEBHOOK_SECRET` environment variable is missing or still set to the placeholder value (`whsec_`). Add the real secret and redeploy.

**Webhook events show as "pending" or "failed" in Stripe/Clerk dashboard**: Check Vercel function logs (Vercel dashboard > Deployments > Functions) for detailed error messages.

### Database Connection Errors

**"Connection refused" or timeout**: Your `DATABASE_URL` may be wrong, or the Neon project may be suspended (free tier pauses after inactivity). Visit the Neon console to verify the project is active and the connection string is correct.

**"relation does not exist"**: You have not pushed your schema to the production database. Run:

```bash
DATABASE_URL="your_production_url" bun run db:push
```

### CSP (Content Security Policy) Errors

If you see `Refused to load` errors in the browser console, an external resource is being blocked by the Content Security Policy defined in `next.config.ts`. Add the domain to the appropriate directive:

```typescript
// next.config.ts — headers() function

const ContentSecurityPolicy = [
  // Add external script domains here:
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://new-service.com ...",
  // Add external API domains here:
  "connect-src 'self' https://api.new-service.com ...",
  // Add external iframe domains here:
  "frame-src 'self' https://new-service.com ...",
].join("; ");
```

### Emails Not Sending

**Emails go to spam or are not received**: Verify your sending domain in Resend. Without domain verification, emails are sent from `onboarding@resend.dev` which often gets filtered.

**"Missing API key"**: Add `RESEND_API_KEY` to your Vercel environment variables and redeploy.

### Environment Variables Not Taking Effect

Vercel caches environment variables per deployment. After changing any environment variable, you must **redeploy** for the change to take effect. Go to Vercel > Deployments > click the three dots on the latest deployment > "Redeploy".

For variables prefixed with `NEXT_PUBLIC_`, changes require a full rebuild because these are inlined at build time.
