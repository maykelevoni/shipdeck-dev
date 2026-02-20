# Task 011: Update README with badges and polished copy

## Description
Modernize the GitHub README with shields.io badges, tighter copy, and links to the docs site.

## Files
- `README.md` (rewrite)

## Requirements

1. **Header section**:
   - ShipDeck title (H1)
   - One-line tagline: "Ship your SaaS in days, not weeks."
   - Shields.io badges row:
     - Next.js 15 badge
     - TypeScript badge
     - Tailwind CSS badge
     - License: MIT badge

2. **What's Included** (concise feature list):
   - Authentication (Clerk) — social logins, protected routes, user management
   - Database (Neon + Drizzle) — type-safe PostgreSQL with migrations
   - Payments (Stripe) — one-time checkout, customer portal, webhooks
   - Email (Resend) — transactional emails with React templates
   - Analytics (PostHog) — event tracking, funnels, feature flags
   - Error Tracking (Sentry) — automatic error capture
   - UI (shadcn/ui + Tailwind) — beautiful, accessible components
   - AI-Powered Dev (/ship) — spec-driven feature development with Claude

3. **Quick Start** (numbered steps):
   1. Clone the repo
   2. `bun install`
   3. `cp .env.local.example .env.local` — fill in keys
   4. `bun run db:push`
   5. `bun run dev`
   Link: "See full setup guide →"

4. **Tech Stack** table (keep existing but cleaner)

5. **Project Structure** (simplified tree — just top-level dirs)

6. **Documentation** link:
   - "Full documentation available at [your-domain]/docs"
   - List of doc sections with brief descriptions

7. **License**: MIT

8. Remove the detailed env var table (that's in Getting Started docs now)
9. Remove the `/ship` detailed section (brief mention in features is enough)
10. Remove the development workflow section (that's in docs now)

## Existing Code to Reference
- `README.md` (current content)

## Acceptance Criteria
- [ ] Badges render correctly on GitHub
- [ ] Quick Start is 5 steps or fewer
- [ ] Links to docs site
- [ ] Professional, scannable formatting
- [ ] No duplicate content between README and docs

## Dependencies
- Task 007 (Getting Started must be written first to avoid duplication)

## Commit Message
docs: modernize README with badges and polished copy
