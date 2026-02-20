# Architecture

System architecture, directory structure, and data flow for the ShipDeck codebase.

## Project Overview

Next.js 15 SaaS boilerplate with pre-configured integrations:

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Auth | Clerk | Sign-in, sign-up, user management |
| Database | Neon PostgreSQL + Drizzle ORM | Data persistence, schema management |
| Payments | Stripe | Checkout, webhooks, subscriptions |
| Email | Resend + React Email | Transactional emails |
| Analytics | PostHog | Event tracking, feature flags |
| Error Tracking | Sentry | Error and performance monitoring |
| UI | shadcn/ui + Tailwind CSS | Component library, styling |
| AI | Anthropic + OpenAI SDKs | AI feature integration |
| File Storage | Vercel Blob | File uploads |
| Deployment | Vercel | Hosting, serverless functions |

---

## Directory Structure

```text
shipdeck/
├── app/                          # Next.js 15 App Router
│   ├── (dashboard)/              # Protected routes (require auth)
│   │   ├── billing/              # Billing page
│   │   │   ├── page.tsx
│   │   │   └── loading.tsx
│   │   ├── dashboard/            # Main dashboard
│   │   │   ├── page.tsx
│   │   │   └── loading.tsx
│   │   ├── settings/             # User settings
│   │   │   ├── page.tsx
│   │   │   ├── loading.tsx
│   │   │   └── portal-button.tsx
│   │   ├── layout.tsx            # Dashboard layout with nav
│   │   ├── loading.tsx           # Shared loading state
│   │   └── user-button-client.tsx
│   ├── admin/                    # Admin-only routes
│   │   ├── page.tsx              # Admin dashboard
│   │   └── users/page.tsx        # User management
│   ├── api/                      # API routes
│   │   ├── ai/generate/route.ts  # AI generation endpoint
│   │   ├── checkout/route.ts     # Stripe checkout session
│   │   ├── export/route.ts       # Data export
│   │   ├── notifications/route.ts
│   │   ├── portal/route.ts       # Stripe customer portal
│   │   ├── upload/route.ts       # Vercel Blob upload
│   │   ├── user/                 # User management APIs
│   │   │   ├── account/route.ts
│   │   │   ├── preferences/route.ts
│   │   │   └── profile/route.ts
│   │   └── webhooks/             # Webhook endpoints
│   │       ├── clerk/route.ts    # Clerk user events
│   │       ├── posthog/route.ts  # PostHog proxy
│   │       └── stripe/route.ts   # Stripe payment events
│   ├── docs/                     # Documentation pages
│   │   ├── [slug]/page.tsx       # Dynamic doc pages
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── sign-in/[[...rest]]/page.tsx  # Clerk sign-in
│   ├── sign-up/[[...rest]]/page.tsx  # Clerk sign-up
│   ├── privacy/page.tsx          # Privacy policy
│   ├── terms/page.tsx            # Terms of service
│   ├── error.tsx                 # Error boundary
│   ├── global-error.tsx          # Global error boundary
│   ├── not-found.tsx             # 404 page
│   ├── layout.tsx                # Root layout (providers)
│   └── page.tsx                  # Landing page
│
├── components/                   # React components
│   ├── ui/                       # shadcn/ui base components
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── checkbox.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── select.tsx
│   │   ├── skeleton.tsx
│   │   ├── sonner.tsx
│   │   └── textarea.tsx
│   ├── providers/
│   │   └── posthog-provider.tsx  # PostHog context provider
│   ├── avatar.tsx
│   ├── checkout-button.tsx
│   ├── delete-account-dialog.tsx
│   ├── docs-sidebar.tsx
│   ├── error-boundary.tsx
│   ├── export-button.tsx
│   ├── file-upload.tsx
│   ├── notification-bell.tsx
│   ├── onboarding-modal.tsx
│   ├── profile-form.tsx
│   ├── settings-toggles.tsx
│   ├── table-of-contents.tsx
│   └── theme-toggle.tsx
│
├── lib/                          # Utility functions and helpers
│   ├── ai.ts                    # AI integration (Anthropic/OpenAI)
│   ├── audit.ts                 # Audit logging
│   ├── auth.ts                  # Auth utilities, admin checks
│   ├── config.ts                # App configuration
│   ├── docs.ts                  # Documentation helpers
│   ├── emails.ts                # Email sending via Resend
│   ├── error-tracking.ts        # Sentry setup
│   ├── export.ts                # Data export
│   ├── notifications.ts         # Notification helpers
│   ├── purchases.ts             # Purchase query helpers
│   ├── rate-limit.ts            # In-memory rate limiting
│   ├── subscriptions.ts         # Subscription query helpers
│   ├── users.ts                 # Clerk-to-DB sync utilities
│   └── utils.ts                 # cn() helper for classnames
│
├── db/                           # Database layer (Drizzle ORM)
│   ├── schema/
│   │   ├── index.ts             # Re-exports all schemas
│   │   ├── users.ts             # Users table
│   │   ├── purchases.ts         # Purchases table
│   │   ├── subscriptions.ts     # Subscriptions table
│   │   ├── notifications.ts     # Notifications table
│   │   └── audit-logs.ts        # Audit logs table
│   └── index.ts                 # Database connection (Neon)
│
├── .claude/                      # Claude Code AI configuration
│   ├── CLAUDE.md                # Main agent instructions
│   ├── skills/                  # AI skills (domain-specific)
│   │   ├── api-routes/
│   │   ├── clerk/
│   │   ├── coderabbit/
│   │   ├── design/
│   │   ├── landing-page/
│   │   ├── neon/
│   │   ├── posthog/
│   │   ├── resend/
│   │   ├── shadcn/
│   │   ├── ship/
│   │   └── stripe/
│   └── commands/                # Reusable commands
│       ├── checkpoint.md
│       ├── tasks.md
│       └── test.md
│
├── docs/                         # Developer documentation
│   ├── GETTING-STARTED.md
│   ├── ARCHITECTURE.md           # This file
│   ├── CODEBASE.md
│   ├── CLERK.md
│   ├── NEON.md
│   ├── STRIPE.md
│   ├── POSTHOG.md
│   ├── RESEND.md
│   ├── SECURITY.md
│   └── TUTORIAL.md
│
├── instrumentation.ts           # Sentry server instrumentation
├── instrumentation-client.ts    # Sentry client instrumentation
├── middleware.ts                 # Clerk auth middleware
├── drizzle.config.ts            # Drizzle ORM configuration
├── next.config.ts               # Next.js config (CSP, rewrites)
├── tailwind.config.ts           # Tailwind CSS configuration
├── ship.sh                      # Ship workflow orchestrator
├── tasks.md                     # Task tracking for AI agents
├── .env.local.example           # Environment variables template
└── package.json                 # Dependencies and scripts
```

---

## Data Flow Diagrams

### Authentication Flow

```text
User --> Clerk (Sign In / Sign Up)
          |
          v
    Clerk Webhook --> /api/webhooks/clerk
                        |
                        v
                  Upsert user in Neon (via Drizzle)
                        |
                        v
                  User synced in database
```

Key files:
- `middleware.ts` -- route protection via `clerkMiddleware()`
- `lib/users.ts` -- `getCurrentUser()`, `getCurrentUserSynced()`
- `lib/auth.ts` -- `isAdmin()`, `isAdminByClerkId()`, `getCurrentDbUser()`
- `db/schema/users.ts` -- user table definition

### Payment Flow (One-Time Purchase)

```text
User --> "Buy Now" button
          |
          v
    POST /api/checkout --> Create Stripe session
                            |
                            v
                      Redirect to Stripe Checkout
                            |
                            v
                      User completes payment
                            |
                            v
                      Stripe Webhook --> /api/webhooks/stripe
                                            |
                                            v
                                      Find/create Clerk user
                                      Insert purchase record
                                      Send receipt email
```

Key files:
- `app/api/checkout/route.ts` -- creates Stripe checkout session
- `app/api/webhooks/stripe/route.ts` -- handles `checkout.session.completed`, subscription events
- `db/schema/purchases.ts` -- purchase records
- `db/schema/subscriptions.ts` -- subscription records

### Analytics Flow

```text
User Action --> posthog.capture()
                  |
                  v
            Rewrite /ingest/* --> PostHog Cloud (us/eu)
```

Key files:
- `components/providers/posthog-provider.tsx` -- client-side provider
- `next.config.ts` -- `/ingest/*` rewrite proxy
- `lib/config.ts` -- PostHog region configuration

---

## Route Protection

### Middleware Rules

Defined in `middleware.ts`:

```typescript
// middleware.ts
const isPublicRoute = createRouteMatcher([
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/webhooks(.*)",
]);

const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/settings(.*)",
  "/billing(.*)",
]);

const isAdminRoute = createRouteMatcher([
  "/admin(.*)",
]);
```

| Route Pattern | Access Level | Protection |
|--------------|-------------|-----------|
| `/` | Public | None |
| `/sign-in`, `/sign-up` | Public | None |
| `/privacy`, `/terms` | Public | None |
| `/docs/*` | Public | None |
| `/api/webhooks/*` | Public | Signature verification |
| `/dashboard/*` | Authenticated | `auth.protect()` |
| `/settings/*` | Authenticated | `auth.protect()` |
| `/billing/*` | Authenticated | `auth.protect()` |
| `/admin/*` | Admin only | `auth.protect()` + `isAdminByClerkId()` |

---

## Database Schema

Five tables defined in `db/schema/`:

```text
users
  id          uuid PK
  clerk_id    text UNIQUE NOT NULL
  email       text NOT NULL
  name        text
  role        text DEFAULT 'user'
  avatar_url  text
  bio         text
  preferences jsonb
  created_at  timestamp
  updated_at  timestamp

purchases
  id                      uuid PK
  clerk_id                text FK -> users.clerk_id
  stripe_customer_id      text
  stripe_session_id       text UNIQUE NOT NULL
  stripe_payment_intent_id text
  amount                  integer NOT NULL (cents)
  currency                text DEFAULT 'usd'
  status                  text NOT NULL
  product_name            text
  created_at              timestamp
  updated_at              timestamp

subscriptions
  id                      uuid PK
  clerk_id                text FK -> users.clerk_id
  stripe_customer_id      text NOT NULL
  stripe_subscription_id  text UNIQUE NOT NULL
  stripe_price_id         text
  status                  text NOT NULL
  current_period_start    timestamp
  current_period_end      timestamp
  cancel_at_period_end    boolean DEFAULT false
  created_at              timestamp
  updated_at              timestamp

notifications
  (see db/schema/notifications.ts)

audit_logs
  (see db/schema/audit-logs.ts)
```

---

## How to Add a Feature

### Adding a New API Route

Create `app/api/your-feature/route.ts`:

```typescript
// app/api/your-feature/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { withRateLimit, RATE_LIMITS } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  // Rate limiting
  const rateLimitResult = await withRateLimit(req, RATE_LIMITS.api);
  if (rateLimitResult) return rateLimitResult;

  // Auth check
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Your logic here

  return NextResponse.json({ success: true });
}
```

### Adding a New Database Table

Create `db/schema/your-table.ts`:

```typescript
// db/schema/your-table.ts
import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { users } from "./users";

export const yourTable = pgTable("your_table", {
  id: uuid("id").primaryKey().defaultRandom(),
  clerkId: text("clerk_id")
    .notNull()
    .references(() => users.clerkId, { onDelete: "cascade" }),
  // ... your fields
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type YourTable = typeof yourTable.$inferSelect;
export type NewYourTable = typeof yourTable.$inferInsert;
```

Then export from `db/schema/index.ts` and run:

```bash
bun run db:push
```

### Adding a New Page

- Public page: `app/your-page/page.tsx`
- Protected page: `app/(dashboard)/your-page/page.tsx`
- Admin page: `app/admin/your-page/page.tsx`

---

## Key Files Reference

| File | Purpose | Key Exports |
|------|---------|-------------|
| `middleware.ts` | Route protection via Clerk | `clerkMiddleware()` |
| `lib/auth.ts` | Admin role checks | `isAdmin()`, `isAdminByClerkId()`, `getCurrentDbUser()` |
| `lib/users.ts` | Clerk-to-DB sync | `getCurrentUser()`, `getCurrentUserSynced()` |
| `lib/config.ts` | App configuration | `getAppUrl()`, `stripeConfig`, `emailConfig` |
| `lib/rate-limit.ts` | API rate limiting | `withRateLimit()`, `RATE_LIMITS` |
| `lib/emails.ts` | Email sending | `sendPurchaseReceipt()`, `sendPurchaseWelcomeEmail()` |
| `db/index.ts` | Database connection | `db` (Drizzle instance) |
| `db/schema/index.ts` | All schema exports | `users`, `purchases`, `subscriptions`, etc. |
| `app/api/checkout/route.ts` | Stripe checkout | Creates checkout session |
| `app/api/webhooks/stripe/route.ts` | Stripe events | Handles payments, subscriptions |
| `next.config.ts` | CSP, rewrites, Sentry | Security headers, PostHog proxy |

---

## Environment Variables

See `.env.local.example` for the full template. Required groups:

```bash
# App
NEXT_PUBLIC_APP_URL=
NEXT_PUBLIC_SITE_URL=

# Clerk (Auth)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
CLERK_WEBHOOK_SECRET=

# Neon (Database)
DATABASE_URL=

# Stripe (Payments)
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
NEXT_PUBLIC_STRIPE_PRICE_ID=

# PostHog (Analytics)
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_REGION=   # us or eu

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

## Deployment

Optimized for Vercel:

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

Zero configuration needed -- Next.js 15 is auto-detected.
