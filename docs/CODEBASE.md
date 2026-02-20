# Codebase Quick Reference

Quick-reference guide for common imports, patterns, and tasks in the ShipDeck codebase.

## TL;DR

Next.js 15 SaaS boilerplate with Clerk (auth), Neon (DB), Stripe (payments), Resend (email), PostHog (analytics), Sentry (errors). All integrations pre-connected and working.

---

## Key Imports

```typescript
// Auth (server-side)
import { auth } from "@clerk/nextjs/server";
import { clerkClient } from "@clerk/nextjs/server";

// Auth (client-side)
import { UserButton, SignInButton } from "@clerk/nextjs";

// Database
import { db } from "@/db";
import { users } from "@/db/schema/users";
import { purchases } from "@/db/schema/purchases";
import { subscriptions } from "@/db/schema/subscriptions";
import { eq, and, or } from "drizzle-orm";

// Stripe
import Stripe from "stripe";

// Rate limiting
import { withRateLimit, RATE_LIMITS } from "@/lib/rate-limit";

// Auth utilities
import { isAdmin, getCurrentDbUser } from "@/lib/auth";
import { getCurrentUser, getCurrentUserSynced } from "@/lib/users";

// Config
import { getAppUrl, stripeConfig, emailConfig } from "@/lib/config";

// UI components
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
```

---

## Core Patterns

### Auth Check in API Route

```typescript
// app/api/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  // Your logic here
  return NextResponse.json({ success: true });
}
```

### Auth Check with Rate Limiting

```typescript
// app/api/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { withRateLimit, RATE_LIMITS } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const rateLimitResult = await withRateLimit(req, RATE_LIMITS.api);
  if (rateLimitResult) return rateLimitResult;

  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  // Your logic here
  return NextResponse.json({ success: true });
}
```

### Database Query

```typescript
// Select user by Clerk ID
import { db } from "@/db";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";

const user = await db
  .select()
  .from(users)
  .where(eq(users.clerkId, clerkId))
  .limit(1);
```

### Database Insert

```typescript
// Insert a new record
import { db } from "@/db";
import { purchases } from "@/db/schema/purchases";

await db.insert(purchases).values({
  clerkId,
  stripeCustomerId,
  stripeSessionId: session.id,
  amount: 9900,
  currency: "usd",
  status: "completed",
  productName: "ShipDeck License",
});
```

### Database Update

```typescript
// Update a record
import { db } from "@/db";
import { subscriptions } from "@/db/schema/subscriptions";
import { eq } from "drizzle-orm";

await db
  .update(subscriptions)
  .set({ status: "canceled", updatedAt: new Date() })
  .where(eq(subscriptions.stripeSubscriptionId, subId));
```

### Get Current User (Server Component)

```typescript
// In any server component or API route
import { getCurrentUser } from "@/lib/users";

const user = await getCurrentUser();
if (!user) {
  // Not authenticated or not in DB
}
```

### Admin Check

```typescript
// lib/auth.ts exports
import { isAdmin, getCurrentDbUser } from "@/lib/auth";

const admin = await isAdmin(); // returns boolean
const user = await getCurrentDbUser(); // returns full user or null
```

---

## File Locations

| Purpose | Location |
|---------|----------|
| Public pages | `app/` |
| Protected pages | `app/(dashboard)/` |
| Admin pages | `app/admin/` |
| API routes | `app/api/` |
| Webhook endpoints | `app/api/webhooks/` |
| UI components (shadcn) | `components/ui/` |
| Feature components | `components/` |
| DB schema definitions | `db/schema/` |
| DB connection | `db/index.ts` |
| Utility functions | `lib/` |
| Claude AI skills | `.claude/skills/` |
| Claude AI commands | `.claude/commands/` |
| Documentation (dev) | `docs/` |
| Documentation (app) | `app/docs/` |

---

## Common Tasks

### Add a new API endpoint

Create `app/api/your-route/route.ts` and export async `GET`/`POST`/`PUT`/`DELETE` functions.

### Add a new database table

1. Create `db/schema/your-table.ts`
2. Add export to `db/schema/index.ts`:
   ```typescript
   // db/schema/index.ts
   export * from "./your-table";
   ```
3. Push to database:
   ```bash
   bun run db:push
   ```

### Add a new page

| Type | Path |
|------|------|
| Public | `app/your-page/page.tsx` |
| Protected | `app/(dashboard)/your-page/page.tsx` |
| Admin | `app/admin/your-page/page.tsx` |

### Add a shadcn/ui component

```bash
bunx shadcn@latest add component-name
```

Components are installed to `components/ui/`.

### Protect a route

Option A: Place inside `app/(dashboard)/` folder group (middleware handles auth).

Option B: Use `auth()` directly in a server component:

```typescript
import { auth } from "@clerk/nextjs/server";

export default async function Page() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");
  // ...
}
```

---

## Webhooks

| Source | Endpoint | Events Handled |
|--------|----------|---------------|
| Clerk | `/api/webhooks/clerk` | `user.created`, `user.updated` |
| Stripe | `/api/webhooks/stripe` | `checkout.session.completed`, `customer.subscription.*`, `invoice.*` |
| PostHog | `/api/webhooks/posthog` | Client-side event proxy |

---

## Scripts

```bash
bun run dev          # Start dev server (port 3000)
bun run build        # Production build
bun run start        # Start production server
bun run lint         # Run ESLint
bun run db:push      # Push schema changes to Neon
bun run db:migrate   # Generate Drizzle migration
bun run db:studio    # Open Drizzle Studio GUI
```

---

## Environment Variables

See `.env.local.example` for full template. Key groups:

```bash
# Clerk (Auth)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# Neon (Database)
DATABASE_URL=

# Stripe (Payments)
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
NEXT_PUBLIC_STRIPE_PRICE_ID=

# PostHog (Analytics)
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_REGION=

# Sentry (Error Tracking)
NEXT_PUBLIC_SENTRY_DSN=

# Resend (Email)
RESEND_API_KEY=
RESEND_FROM_EMAIL=

# Vercel Blob (File Storage)
BLOB_READ_WRITE_TOKEN=

# AI (Optional)
OPENAI_API_KEY=
ANTHROPIC_API_KEY=
```

---

## Middleware

`middleware.ts` uses `clerkMiddleware()` to:
- Allow public routes (`/sign-in`, `/sign-up`, `/api/webhooks`)
- Protect dashboard routes (`/dashboard/*`, `/settings/*`, `/billing/*`)
- Protect admin routes (`/admin/*`) with role check via `isAdminByClerkId()`
- Redirect unauthenticated users to sign-in

---

## Naming Conventions

| Element | Convention | Example |
|---------|-----------|---------|
| Component files | `kebab-case.tsx` | `checkout-button.tsx` |
| Utility files | `kebab-case.ts` | `rate-limit.ts` |
| DB tables (SQL) | `snake_case` | `audit_logs` |
| DB tables (Drizzle) | `camelCase` | `auditLogs` |
| React components | `PascalCase` | `CheckoutButton` |
| API routes | `app/api/feature-name/route.ts` | `app/api/checkout/route.ts` |

---

## Gotchas

1. **Server vs Client**: Use `"use client"` directive for interactive Clerk components (`UserButton`, `SignInButton`) and any components using React hooks.
2. **Hydration**: Wrap client-only Clerk components in `useEffect` mount checks if they appear conditionally.
3. **Webhook verification**: Always verify webhook signatures (`stripe.webhooks.constructEvent()`). Never trust unverified payloads.
4. **DB connections**: Always use the singleton `db` export from `@/db`. Never create new connections.
5. **API routes**: Always check `auth()` at the start of protected endpoints.
6. **Rate limiting**: Apply `withRateLimit()` before auth checks in API routes.
7. **Amounts**: Stripe amounts are in cents. `$99.00` = `9900`.

---

## Tech Stack Versions

| Technology | Version |
|-----------|---------|
| Next.js | 15 (App Router, Server Components) |
| React | 19 |
| TypeScript | 5 |
| Clerk | 6 |
| Drizzle ORM | 0.45+ |
| Stripe SDK | 20+ |
| Tailwind CSS | 3.4 |
| shadcn/ui | Latest |
| Sentry | 10+ |
| PostHog | 1.335+ |
