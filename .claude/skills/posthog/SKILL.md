---
name: posthog
description: Implement PostHog analytics, feature flags, and session replay for Next.js apps. Use this skill for event tracking, user identification, A/B testing, experiments, and session recording setup.
allowed-tools: Read, Glob, Grep, Write, Edit, WebSearch, Bash
---

# PostHog Implementation (Next.js 15+)

**This boilerplate already has PostHog integrated.**

**Current implementation:**
- `components/providers/posthog-provider.tsx` - PostHog client wrapper
- `app/layout.tsx` - PostHog provider added to root
- `next.config.ts` - Reverse proxy configured (`/ingest`)
- `app/api/webhooks/posthog/route.ts` - PostHog proxy endpoint

---

## Task Tracking

When implementing PostHog, track these tasks in `tasks.md`:

1. Install dependencies (`posthog-js`, `posthog-node`)
2. Add environment variables to `.env.local`
3. Create PostHog provider
4. Set up reverse proxy in `next.config.ts` (bypasses ad blockers)
5. Add provider to root layout
6. Create server client (`lib/posthog.ts`)
7. Test events are being captured
8. Move to `[~] TESTING` and verify

---

## Quick Setup

### Environment Variables

```bash
# .env.local
NEXT_PUBLIC_POSTHOG_KEY=phc_your_project_key
# Options: us, eu. Default is us.
NEXT_PUBLIC_POSTHOG_REGION=us
```

### Reverse Proxy Setup (RECOMMENDED)

**IMPORTANT:** Ad blockers block direct PostHog requests. Use a reverse proxy.

Add to `next.config.ts`:

```typescript
async rewrites() {
  const posthogRegion = process.env.NEXT_PUBLIC_POSTHOG_REGION || "us";
  const posthogHost = `${posthogRegion}.i.posthog.com`;

  return [
    {
      source: "/ingest/:path*",
      destination: `https://${posthogHost}/:path*`,
    },
  ];
}
```

### PostHog Provider

Create `components/providers/posthog-provider.tsx`:

```typescript
'use client'
import posthog from 'posthog-js'
import { PostHogProvider as PHProvider } from 'posthog-js/react'
import { useEffect } from 'react'

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
      api_host: '/ingest', // Use reverse proxy
      capture_pageview: false,
      person_profiles: 'identified_only',
    })
  }, [])

  return <PHProvider posthog={posthog}>{children}</PHProvider>
}
```

---

## Testing Checklist

Before marking as `[x] READY`, verify:

- [ ] Events appear in PostHog dashboard
- [ ] Reverse proxy bypasses ad blockers
- [ ] Pageviews are tracked correctly
- [ ] Feature flags can be retrieved
- [ ] Server-side events work
