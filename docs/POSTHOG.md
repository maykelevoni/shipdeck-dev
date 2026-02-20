# PostHog Analytics Guide

Complete guide for using PostHog analytics in this boilerplate.

---

## What's Included

- PostHog client SDK
- Server-side analytics
- Reverse proxy (bypasses ad blockers)
- Page view autocapture
- User identification with Clerk

---

## Files Reference

| File | Purpose |
|------|---------|
| `components/providers/posthog-provider.tsx` | PostHog wrapper |
| `lib/config.ts` | PostHog configuration |
| `next.config.ts` | Reverse proxy config |
| `app/api/webhooks/posthog/route.ts` | Proxy endpoint |

---

## Setup Steps

### 1. Get PostHog Keys

1. Go to https://posthog.com
2. Sign up and create a project
3. Copy to `.env.local`:

```bash
NEXT_PUBLIC_POSTHOG_KEY=phc_...
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
```

### 2. Test

```bash
bun run dev
```

Visit any page and check PostHog dashboard for events.

---

## Common Tasks

### Track Custom Event (Client)

```typescript
"use client";
import { usePostHog } from "posthog-js/react";

export function MyComponent() {
  const posthog = usePostHog();

  const handleClick = () => {
    posthog.capture("button_clicked", {
      button_name: "cta",
      page: "/dashboard",
    });
  };

  return <button onClick={handleClick}>Click me</button>;
}
```

### Track Event (Server)

```typescript
import { getPostHog } from "@/lib/posthog-server";

export async function MyServerAction() {
  const posthog = getPostHog();
  await posthog.capture({
    distinctId: "user_123",
    event: "server_action",
    properties: { action: "create_post" },
  });
}
```

### Identify User

```typescript
import { usePostHog } from "posthog-js/react";
import { useUser } from "@clerk/nextjs";

export function IdentifyUser() {
  const posthog = usePostHog();
  const { user } = useUser();

  useEffect(() => {
    if (user) {
      posthog.identify(user.id, {
        email: user.emailAddresses[0]?.emailAddress,
        name: user.fullName,
      });
    }
  }, [user]);
}
```

### Use Feature Flags

```typescript
"use client";
import { useFeatureFlagEnabled } from "posthog-js/react";

export function NewFeature() {
  const isEnabled = useFeatureFlagEnabled("new-feature");

  if (!isEnabled) return null;

  return <div>New feature!</div>;
}
```

---

## Event Naming Convention

Follow this pattern for consistent events:

| Pattern | Example |
|---------|---------|
| `category:action` | `signup:form_submit` |
| `feature:action` | `dashboard:project_create` |
| `lifecycle:event` | `user:signup_complete` |

---

## Reverse Proxy

The boilerplate uses a reverse proxy to bypass ad blockers. This is configured in `next.config.ts`:

```typescript
async rewrites() {
  return [
    { source: "/ingest/:path*", destination: "https://us.i.posthog.com/:path*" },
  ];
}
```

---

## Page Views

Page views are auto-captured. To disable:

```typescript
posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
  capture_pageview: false,
});
```

Then capture manually:

```typescript
useEffect(() => {
  posthog.capture("$pageview");
}, []);
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Events not showing | Check API key, disable ad blocker |
| Reverse proxy fails | Check `next.config.ts` rewrites |
| User not identified | Call `identify()` before events |

---

## Resources

- [PostHog Docs](https://posthog.com/docs)
- [Next.js Guide](https://posthog.com/docs/libraries/next-js)
