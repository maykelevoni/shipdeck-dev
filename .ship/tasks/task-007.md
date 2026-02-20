# Task 007: Rewrite Getting Started and Tutorial docs

## Description
Rewrite the Getting Started and Tutorial guides from the user's perspective. These are the first docs a buyer reads — they should feel welcoming and actionable.

## Files
- `docs/GETTING-STARTED.md` (rewrite)
- `docs/TUTORIAL.md` (rewrite)

## Requirements

### GETTING-STARTED.md
Rewrite with this tone and structure:
1. **Welcome section**: "You just got ShipDeck — let's get you up and running."
2. **Prerequisites**: Node.js 18+, Bun, Git, a code editor
3. **Step 1: Clone & Install**: `git clone` + `bun install`
4. **Step 2: Set Up Services** (one subsection per service):
   - Each service: what it does for you, where to sign up (with link), which env vars to grab, where to paste them
   - Order: Clerk → Neon → Stripe → Resend → PostHog → Sentry (optional)
   - Keep it concise — 3-5 sentences per service + the env var names
5. **Step 3: Set Up Database**: `bun run db:push`
6. **Step 4: Run It**: `bun run dev`, open localhost:3000
7. **Verify It Works** checklist:
   - [ ] Landing page loads
   - [ ] You can sign up / sign in
   - [ ] Dashboard shows after login
   - [ ] Stripe checkout works (test mode)
8. **What's Next**: links to Tutorial, Customization, Deployment docs

### TUTORIAL.md
Rewrite as a guided tutorial — "Build your first feature on ShipDeck":
1. **Intro**: What you'll build (e.g., a simple notes feature or task list)
2. **Step 1: Add a Database Table**: Create a new Drizzle schema, run `bun run db:push`
3. **Step 2: Create an API Route**: Protected endpoint with auth check
4. **Step 3: Build the UI**: Dashboard page with form and list, using shadcn/ui components
5. **Step 4: Wire It Together**: Fetch data, handle form submission
6. **Step 5: Track It**: Add a PostHog event
7. **Recap**: What you learned, links to deeper docs

Each step should have complete, copy-pasteable code examples with file paths.

## Existing Code to Reference
- `docs/GETTING-STARTED.md` (current content for reference)
- `docs/TUTORIAL.md` (current content for reference)
- `db/schema/` (for schema example patterns)
- `app/api/` (for API route patterns)

## Acceptance Criteria
- [ ] Getting Started reads naturally from a buyer's perspective
- [ ] Each service setup is clear with sign-up links and env var names
- [ ] Tutorial walks through a complete feature end-to-end
- [ ] All code examples include file paths and language tags
- [ ] No jargon without explanation

## Dependencies
- None (content-only task)

## Commit Message
docs: rewrite getting started and tutorial for users
