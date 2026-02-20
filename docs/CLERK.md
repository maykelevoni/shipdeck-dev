# Authentication

Clerk handles all authentication for your app -- sign-up, sign-in, session management, and user profiles -- so you never have to build auth from scratch.

> If you followed the Getting Started guide, basic setup is already done. Your Clerk keys are in `.env.local` and the middleware is configured.

---

## How Auth Works in Your App

Here is the simplified flow:

```
User visits /dashboard
  -> middleware.ts checks if they're signed in
  -> Not signed in? Redirect to /sign-in
  -> Signed in? Let them through

User signs up
  -> Clerk creates the user
  -> Clerk webhook syncs user to your Neon database
  -> User lands on /dashboard
```

The middleware (`middleware.ts`) is the gatekeeper. It sorts every request into three buckets:

1. **Public routes** -- `/sign-in`, `/sign-up`, `/api/webhooks` -- anyone can access these
2. **Protected routes** -- `/dashboard`, `/settings`, `/billing` -- must be signed in
3. **Admin routes** -- `/admin` -- must be signed in AND have the `admin` role in your database

---

## Common Tasks

### Protect a New Route

To require sign-in for a new route, add it to the protected route matcher in your middleware.

```typescript
// middleware.ts
const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/settings(.*)",
  "/billing(.*)",
  "/your-new-route(.*)",  // Add your route here
]);
```

Any route inside the `(dashboard)` folder group is already protected by this matcher. If your route lives elsewhere, add it explicitly.

### Get the Current User in a Server Component

Use `auth()` from Clerk to get the Clerk user ID, then look up your database user if you need the full profile.

```typescript
// app/(dashboard)/profile/page.tsx
import { auth } from "@clerk/nextjs/server";
import { getCurrentUser } from "@/lib/users";

export default async function ProfilePage() {
  // Option 1: Just need the Clerk user ID
  const { userId } = await auth();

  // Option 2: Need the full user record from your database
  const user = await getCurrentUser();

  return <div>Hello, {user?.name}</div>;
}
```

### Get the Current User in an API Route

Always check authentication before doing anything else in your API routes.

```typescript
// app/api/your-route/route.ts
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // You're authenticated -- do your thing
}
```

### Get User Data on the Client

Use Clerk's `useUser` hook in client components.

```typescript
// components/user-greeting.tsx
"use client";
import { useUser } from "@clerk/nextjs";

export function UserGreeting() {
  const { user, isLoaded } = useUser();

  if (!isLoaded) return <div>Loading...</div>;

  return <div>Hello, {user?.fullName}</div>;
}
```

### Check if the Current User Is an Admin

Your app stores roles in the database (`users.role` column). Use the helpers in `lib/auth.ts`.

```typescript
// In a server component or API route
// lib/auth.ts
import { isAdmin, getCurrentUserRole } from "@/lib/auth";

// Simple boolean check
const adminCheck = await isAdmin();
if (!adminCheck) {
  redirect("/dashboard");
}

// Or get the role string ("user" | "admin")
const role = await getCurrentUserRole();
```

The middleware already blocks non-admins from `/admin(.*)` routes automatically, so you only need these helpers for conditional UI or logic within allowed routes.

### Add Social Logins (Google, GitHub, etc.)

You do not need to change any code for this. It is entirely configured in the Clerk dashboard.

1. Go to Clerk Dashboard -> **User & Authentication** -> **Social Connections**
2. Enable the providers you want (Google, GitHub, etc.)
3. For production, add your own OAuth credentials (Clerk provides the redirect URL)

Your sign-in and sign-up pages will automatically show the new social buttons.

### Customize Sign-In Appearance

Clerk components accept an `appearance` prop. You can theme them to match your app.

```typescript
// app/sign-in/[[...sign-in]]/page.tsx
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <SignIn
      appearance={{
        elements: {
          rootBox: "mx-auto",
          card: "bg-zinc-900 border-zinc-800",
        },
      }}
    />
  );
}
```

See the [Clerk Appearance docs](https://clerk.com/docs/customization/overview) for all available options.

---

## Key Files

| File | What it does |
|------|-------------|
| `middleware.ts` | Protects routes, redirects unauthenticated users, blocks non-admins |
| `lib/auth.ts` | Admin role checks (`isAdmin`, `getCurrentUserRole`) |
| `lib/users.ts` | Database user lookups (`getCurrentUser`, `getUserByClerkId`) |
| `app/sign-in/[[...sign-in]]/page.tsx` | Sign-in page |
| `app/sign-up/[[...sign-up]]/page.tsx` | Sign-up page |

---

## Troubleshooting

**Middleware is not protecting my route**
Check that your route pattern is in the `isProtectedRoute` matcher in `middleware.ts`. Patterns use regex -- `/dashboard(.*)` matches `/dashboard`, `/dashboard/settings`, etc.

**"Unauthorized" errors in API routes**
Make sure you are calling `await auth()` (not just `auth()` -- it is async in Next.js 15). Also check that the request includes the session cookie (client-side `fetch` calls within your app do this automatically).

**User exists in Clerk but not in your database**
The Clerk webhook might not have fired yet. Use `getCurrentUserSynced()` from `lib/users.ts` which handles this gracefully. For a permanent fix, make sure your Clerk webhook endpoint (`/api/webhooks/clerk`) is set up and receiving `user.created` events.

**Social login buttons not appearing**
Enable the providers in the Clerk Dashboard under Social Connections. No code changes needed.

**CSP errors in the browser console**
If you see Content Security Policy errors mentioning `clerk.accounts.dev`, make sure your `next.config.ts` includes Clerk domains in the CSP headers. See the CSP section in `CLAUDE.md` for the exact configuration.

---

## Resources

- [Clerk Docs](https://clerk.com/docs)
- [Clerk + Next.js Guide](https://clerk.com/docs/quickstarts/nextjs)
- [Clerk Appearance Customization](https://clerk.com/docs/customization/overview)
