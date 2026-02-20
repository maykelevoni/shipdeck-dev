# Task 008: Create Customization and Deployment guides

## Description
Write two new docs that don't exist yet: Customization (how to make ShipDeck yours) and Deployment (how to go live).

## Files
- `docs/CUSTOMIZATION.md` (create)
- `docs/DEPLOYMENT.md` (create)

## Requirements

### CUSTOMIZATION.md
Structure:
1. **Intro**: "ShipDeck is your starting point — here's how to make it yours."
2. **Change Your App Name & Branding**
   - Where the app name appears: `app/layout.tsx` metadata, landing page, dashboard nav
   - How to update: specific file paths and what to change
   - Favicon and logos: where they live, how to replace
3. **Customize the Landing Page**
   - File: `app/page.tsx`
   - Sections breakdown: what each section does
   - How to edit hero text, features, pricing, FAQ
   - How to change the pricing amount (env var + Stripe dashboard)
4. **Add a Dashboard Page**
   - Create a new file in `app/(dashboard)/your-page/page.tsx`
   - Copy the pattern from existing dashboard pages
   - Add it to the dashboard navigation
   - Complete code example
5. **Add a Database Table**
   - Create schema in `db/schema/your-table.ts`
   - Export from `db/schema/index.ts`
   - Run `bun run db:push`
   - Query with Drizzle ORM
   - Complete code example
6. **Create an API Route**
   - Create `app/api/your-endpoint/route.ts`
   - Auth check pattern
   - Request validation
   - Complete code example
7. **Modify the Theme**
   - CSS variables in `app/globals.css`
   - How to change primary color, border radius, fonts

### DEPLOYMENT.md
Structure:
1. **Intro**: "Ready to go live? Here's how to deploy ShipDeck."
2. **Deploy to Vercel**
   - Connect GitHub repo
   - Set framework preset to Next.js
   - Add all environment variables (full checklist)
   - Deploy
3. **Production Environment Variables**
   - Full table: variable name, where to get production value, notes
   - Highlight differences from dev (e.g., Stripe live keys vs test keys)
4. **Set Up Production Webhooks**
   - Stripe webhook: endpoint URL, events to listen for, signing secret
   - Clerk webhook: endpoint URL, events, signing secret
   - Step-by-step with screenshots descriptions
5. **Custom Domain**
   - Add domain in Vercel
   - Update DNS records
   - Update `NEXT_PUBLIC_APP_URL`
   - Update Clerk allowed origins
6. **Post-Deploy Checklist**
   - [ ] Landing page loads on custom domain
   - [ ] Sign up / sign in works
   - [ ] Stripe checkout completes (live mode)
   - [ ] Webhooks fire successfully
   - [ ] Emails send from your domain
   - [ ] Analytics events appear in PostHog
   - [ ] Errors appear in Sentry
7. **Troubleshooting**
   - Common deployment issues and fixes

## Existing Code to Reference
- `app/page.tsx` (landing page structure)
- `app/(dashboard)/` (dashboard page patterns)
- `db/schema/` (schema patterns)
- `app/api/` (API route patterns)
- `.env.local.example` (all env vars)

## Acceptance Criteria
- [ ] Customization guide covers branding, landing page, dashboard, DB, API, theme
- [ ] Deployment guide covers Vercel, env vars, webhooks, domain, verification
- [ ] All code examples are copy-pasteable with file paths
- [ ] Written from user perspective ("you" language)

## Dependencies
- None (content-only task)

## Commit Message
docs: add customization and deployment guides
