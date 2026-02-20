# Security Guide

Security features, configurations, and best practices for the ShipDeck codebase.

## Security Features

### Authentication and Authorization

| Feature | Implementation | File |
|---------|---------------|------|
| User authentication | Clerk (industry-standard auth provider) | `middleware.ts` |
| Route protection | Middleware-based with `clerkMiddleware()` | `middleware.ts` |
| Session management | Clerk secure session handling | Clerk SDK |
| Admin role check | Database role lookup | `lib/auth.ts` |
| Auth utilities | Clerk-to-DB user sync | `lib/users.ts` |

### API Security

| Feature | Implementation | File |
|---------|---------------|------|
| Rate limiting | In-memory rate limiter | `lib/rate-limit.ts` |
| Auth required | All protected endpoints check `auth()` | API routes |
| Webhook verification | Signature validation (Stripe, Clerk) | `app/api/webhooks/*/route.ts` |
| Parameterized queries | Drizzle ORM (SQL injection prevention) | All DB queries |

### Security Headers

Configured in `next.config.ts`, applied to all routes via `/(.*)`  matcher:

| Header | Value | Purpose |
|--------|-------|---------|
| Content-Security-Policy | See CSP section below | XSS and injection prevention |
| X-Frame-Options | `DENY` | Clickjacking prevention |
| X-Content-Type-Options | `nosniff` | MIME sniffing prevention |
| Referrer-Policy | `strict-origin-when-cross-origin` | Referrer leakage prevention |
| X-XSS-Protection | `1; mode=block` | Legacy XSS filter |
| Strict-Transport-Security | `max-age=31536000; includeSubDomains` | HTTPS enforcement |
| Permissions-Policy | `camera=(self), microphone=(self), geolocation=(self)` | Feature restrictions |

---

## Content Security Policy (CSP)

Full CSP as defined in `next.config.ts`:

```typescript
// next.config.ts -- ContentSecurityPolicy directives
const ContentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net https://js.stripe.com https://*.clerk.accounts.dev https://*.clerk.com https://challenges.cloudflare.com https://browser.sentry-cdn.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: https: blob:",
  "connect-src 'self' https://*.clerk.accounts.dev https://*.clerk.com https://api.stripe.com https://js.stripe.com https://us.i.posthog.com https://eu.i.posthog.com https://us-assets.i.posthog.com https://eu-assets.i.posthog.com https://*.ingest.sentry.io",
  "frame-src 'self' https://js.stripe.com https://hooks.stripe.com https://challenges.cloudflare.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");
```

### CSP Directive Reference

| Directive | Allowed Origins | Services |
|-----------|----------------|----------|
| `script-src` | `self`, `unsafe-inline`, `unsafe-eval`, `cdn.jsdelivr.net`, `js.stripe.com`, `*.clerk.accounts.dev`, `*.clerk.com`, `challenges.cloudflare.com`, `browser.sentry-cdn.com` | Stripe, Clerk, Cloudflare Turnstile, Sentry |
| `style-src` | `self`, `unsafe-inline`, `fonts.googleapis.com` | Google Fonts |
| `font-src` | `self`, `fonts.gstatic.com` | Google Fonts |
| `img-src` | `self`, `data:`, `https:`, `blob:` | All HTTPS images |
| `connect-src` | `self`, `*.clerk.accounts.dev`, `*.clerk.com`, `api.stripe.com`, `js.stripe.com`, `us.i.posthog.com`, `eu.i.posthog.com`, `*-assets.i.posthog.com`, `*.ingest.sentry.io` | Clerk, Stripe, PostHog, Sentry |
| `frame-src` | `self`, `js.stripe.com`, `hooks.stripe.com`, `challenges.cloudflare.com` | Stripe, Cloudflare |
| `worker-src` | `self`, `blob:` | Service workers |
| `object-src` | `none` | Blocked |
| `base-uri` | `self` | Restricted |
| `form-action` | `self` | Restricted |

### Adding a New External Service to CSP

When integrating a new service, update the CSP in `next.config.ts`:

```typescript
// next.config.ts -- add domains to the relevant directives
"script-src '...' https://new-service.com",    // External JS
"connect-src '...' https://api.new-service.com", // API calls
"frame-src '...' https://new-service.com",      // Iframes
"style-src '...' https://new-service.com",      // Stylesheets
"img-src '...' https://cdn.new-service.com",    // Images
```

Failure to update CSP will cause silent failures that are difficult to debug. Always check the browser console for CSP violation errors after adding external services.

---

## Rate Limiting

In-memory rate limiter at `lib/rate-limit.ts`. Uses user ID (authenticated) or IP address (unauthenticated) as the identifier.

### Usage

```typescript
// app/api/your-route/route.ts
import { withRateLimit, RATE_LIMITS } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const result = await withRateLimit(req, RATE_LIMITS.api);
  if (result) return result; // Returns 429 if rate limited
  // ... proceed with route logic
}
```

### Pre-Configured Limits

As defined in `lib/rate-limit.ts`:

| Key | Limit | Window | Purpose |
|-----|-------|--------|---------|
| `auth` | 5 requests | 60 seconds | Authentication endpoints |
| `email` | 3 requests | 3600 seconds (1 hour) | Email sending |
| `webhook` | 100 requests | 60 seconds | Payment webhooks (trusted source) |
| `api` | 30 requests | 60 seconds | General API routes |
| `checkout` | 5 requests | 60 seconds | Stripe checkout |
| `portal` | 10 requests | 60 seconds | Customer portal |

### Custom Rate Limit

```typescript
// app/api/your-route/route.ts
import { withRateLimit } from "@/lib/rate-limit";

const result = await withRateLimit(req, {
  limit: 15,
  window: 120,
  key: "custom-feature",
});
if (result) return result;
```

### Rate Limit Response

When rate limited, the API returns:

```json
{
  "error": "Too many requests",
  "message": "Rate limit exceeded. Try again in 42 seconds."
}
```

With headers:

| Header | Description |
|--------|------------|
| `X-RateLimit-Limit` | Maximum requests allowed |
| `X-RateLimit-Remaining` | Requests remaining (`0` when limited) |
| `X-RateLimit-Reset` | ISO timestamp when window resets |
| `Retry-After` | Seconds until next allowed request |

### Production Note

The current rate limiter is in-memory and resets on server restart. For production with multiple instances, consider replacing with [Upstash Redis](https://upstash.com) or a similar distributed store.

---

## Best Practices

### 1. Always Check Auth in API Routes

```typescript
// app/api/your-route/route.ts
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  // ... rest of your logic
}
```

### 2. Use Parameterized Queries

Drizzle ORM prevents SQL injection by default:

```typescript
// Safe -- Drizzle handles parameterization
import { db } from "@/db";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";

await db.select().from(users).where(eq(users.id, userId));
```

```typescript
// NEVER do this -- vulnerable to SQL injection
await db.execute(`SELECT * FROM users WHERE id = '${userId}'`);
```

### 3. Verify Webhook Signatures

Always verify webhook signatures before processing. Example from `app/api/webhooks/stripe/route.ts`:

```typescript
// app/api/webhooks/stripe/route.ts
const body = await req.text();
const signature = headersList.get("stripe-signature");

let event: Stripe.Event;
try {
  event = stripe.webhooks.constructEvent(body, signature!, webhookSecret);
} catch (err) {
  return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
}
```

### 4. Protect Sensitive Environment Variables

- Never commit `.env.local` to version control
- Use `.env.local.example` as a template (no real values)
- Prefix client-safe variables with `NEXT_PUBLIC_`
- Keep server secrets (API keys, webhook secrets) without the `NEXT_PUBLIC_` prefix

### 5. Input Sanitization

For user-provided content, especially AI prompts:

```typescript
function sanitizePrompt(input: string): string {
  return input
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(/\u0000/g, "")
    .trim()
    .substring(0, 10000);
}
```

---

## Production Checklist

Before deploying to production:

- [ ] All environment variables set in Vercel (no placeholder values)
- [ ] `STRIPE_WEBHOOK_SECRET` configured with production endpoint
- [ ] `CLERK_WEBHOOK_SECRET` configured with production endpoint
- [ ] HTTPS enabled (automatic on Vercel)
- [ ] CSP headers reviewed for your specific external services
- [ ] Rate limiting tested under expected load
- [ ] Sentry error tracking configured (`NEXT_PUBLIC_SENTRY_DSN`)
- [ ] Authentication flow tested end-to-end
- [ ] Payment flow tested with Stripe test cards
- [ ] Email sending verified (Resend domain verified)
- [ ] PostHog analytics events firing correctly
- [ ] Webhook failure monitoring set up
- [ ] No `.env.local` or credentials committed to git
- [ ] Database connection string uses SSL (`?sslmode=require`)

---

## Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Clerk Security](https://clerk.com/docs/security)
- [Stripe Security](https://stripe.com/docs/security)
- [Next.js Security](https://nextjs.org/docs/app/building-your-application/configuring/security)
- [Upstash Rate Limiting](https://upstash.com/docs/oss/sdks/ts/ratelimit/overview)
