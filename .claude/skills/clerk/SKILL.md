---
name: clerk
description: Implement Clerk authentication in Next.js projects. Use for user sign-in/sign-up, middleware route protection, server-side auth, user metadata sync, and organization support.
allowed-tools: Read, Glob, Grep, Write, Edit, Bash, WebSearch
---

# Clerk Authentication (Next.js 15+)

**This boilerplate already has Clerk integrated.** See [ARCHITECTURE.md](../../ARCHITECTURE.md) and [CODEBASE.md](../../CODEBASE.md) for current implementation details.

**Current implementation:**
- `middleware.ts` - Route protection for `(dashboard)` routes
- `app/sign-in` and `app/sign-up` - Auth pages
- `lib/users.ts` - User sync utilities
- `app/api/webhooks/clerk/route.ts` - User created → DB sync + welcome email

---

## Task Tracking

When implementing Clerk, track these tasks in `tasks.md`:

1. Install `@clerk/nextjs`
2. Add environment variables to `.env.local`
3. Set up middleware (`middleware.ts`)
4. Add ClerkProvider to root layout
5. Create sign-in page (`app/sign-in/[[...sign-in]]/page.tsx`)
6. Create sign-up page (`app/sign-up/[[...sign-up]]/page.tsx`)
7. Create user profile sync to database
8. Add auth-protected example page
9. Test sign-in/sign-up flow
10. Move to `[~] TESTING` and verify

Mark each task as DONE in `tasks.md` as you complete.

---

## Quick Setup

### Installation

```bash
bun add @clerk/nextjs
```

### Environment Variables

```bash
# .env.local
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
```

### Middleware Setup

Create `middleware.ts` in project root:

```typescript
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/billing(.*)",
  "/settings(.*)",
]);

const isPublicRoute = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/webhooks(.*)",
]);

export default clerkMiddleware((auth, request) => {
  if (isProtectedRoute(request)) {
    auth().protect();
  }
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/"],
};
```

### Add ClerkProvider to Layout

Update `app/layout.tsx`:

```typescript
import { ClerkProvider } from "@clerk/nextjs";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>{children}</body>
      </html>
    </ClerkProvider>
  );
}
```

---

## Testing Checklist

Before marking as `[x] READY`, verify:

- [ ] Sign-in page loads correctly
- [ ] Sign-up page loads correctly
- [ ] Can sign up with email
- [ ] Can sign in with credentials
- [ ] Middleware protects routes correctly
- [ ] Server-side auth works
- [ ] User data syncs to database
- [ ] Sign out works correctly
- [ ] Webhook receives user.created event
