# Feature Spec: Documentation Site & README Update

## Feature Summary
Build a proper documentation website at `/docs` with two sections: **User Guides** (tutorials for people who bought ShipDeck) and **Reference** (technical docs for AI tools and developers). Includes sidebar navigation, markdown rendering with syntax highlighting, and an updated GitHub README.

## Problem Statement
1. ShipDeck's docs hub at `/docs` links to routes that 404 — there's no dynamic renderer
2. The existing 10 markdown docs are written as internal code maps, not user guides. A buyer who just paid $99 opens the docs and sees file paths and schema definitions instead of "here's how to launch your SaaS"
3. The README is decent but could be more polished for GitHub visitors

## User Stories

### US-1: New buyer sets up ShipDeck
**As a** person who just bought ShipDeck,
**I want** a clear guide that walks me through setup step by step,
**So that** I can go from purchase to running app in under 30 minutes.

**Acceptance Criteria:**
- [ ] "Getting Started" guide written from user perspective ("You just bought ShipDeck...")
- [ ] Covers: clone repo, install deps, set up each service, run dev, verify it works
- [ ] Each service setup has screenshots/descriptions of where to find keys
- [ ] A checklist at the end: "Your app should now show X, Y, Z"

### US-2: User customizes ShipDeck for their SaaS
**As a** ShipDeck user building my own product,
**I want** guides on how to customize the boilerplate,
**So that** I can change branding, add features, and make it mine.

**Acceptance Criteria:**
- [ ] Guide covers: changing app name/branding, modifying landing page, adding new dashboard pages
- [ ] Guide covers: adding database tables, creating API routes, adding new pages
- [ ] Follows a tutorial style: "To add a new feature, do A, then B, then C"

### US-3: User deploys to production
**As a** ShipDeck user ready to launch,
**I want** a deployment guide,
**So that** I can deploy to Vercel with all services properly configured.

**Acceptance Criteria:**
- [ ] Step-by-step Vercel deployment
- [ ] How to set up production webhooks (Stripe, Clerk)
- [ ] Custom domain setup
- [ ] Environment variables checklist for production

### US-4: Developer/AI uses reference docs
**As a** developer (or AI tool) working in the codebase,
**I want** technical reference docs with clear structure,
**So that** I can quickly find how things work under the hood.

**Acceptance Criteria:**
- [ ] Architecture overview with data flows
- [ ] Per-service reference (Clerk, Neon, Stripe, PostHog, Resend)
- [ ] Code examples with language tags and file paths
- [ ] Each doc self-contained
- [ ] Consistent heading hierarchy

### US-5: User browses docs on the website
**As a** ShipDeck user,
**I want** a clean docs site with sidebar navigation,
**So that** I can find and read any doc easily.

**Acceptance Criteria:**
- [ ] `/docs` shows docs hub with categorized cards
- [ ] `/docs/[slug]` renders markdown with syntax highlighting
- [ ] Sidebar groups docs into "User Guides" and "Reference"
- [ ] Active page highlighted in sidebar
- [ ] Mobile-friendly with collapsible sidebar
- [ ] Table of contents from headings within each doc

### US-6: GitHub visitor evaluates ShipDeck
**As a** potential buyer browsing GitHub,
**I want** a professional README,
**So that** I quickly understand what ShipDeck is and whether it's worth buying.

**Acceptance Criteria:**
- [ ] Clear value proposition at top
- [ ] Tech stack with badges
- [ ] Quick start (3-5 steps)
- [ ] Feature highlights
- [ ] Links to full docs
- [ ] Professional formatting

## Content Structure

### User Guides (new — written for the buyer)
| Doc | Slug | Purpose |
|-----|------|---------|
| Getting Started | `getting-started` | Purchase → running app in 30 min |
| Tutorial | `tutorial` | Build your first feature on ShipDeck |
| Customization | `customization` | Branding, landing page, adding features |
| Deployment | `deployment` | Vercel deploy + production webhooks |

### Service Guides (rewrite existing — user perspective)
| Doc | Slug | Purpose |
|-----|------|---------|
| Authentication | `clerk` | Set up Clerk for YOUR app |
| Database | `neon` | Set up Neon + add your own tables |
| Payments | `stripe` | Configure Stripe for your product |
| Analytics | `posthog` | Track events in your app |
| Email | `resend` | Send emails from your app |

### Reference (keep/polish existing — for devs & AI)
| Doc | Slug | Purpose |
|-----|------|---------|
| Architecture | `architecture` | Codebase structure, data flows, patterns |
| Codebase | `codebase` | Quick reference: files, imports, conventions |
| Security | `security` | Security features, rate limiting, best practices |

## Technical Requirements

1. **Dynamic markdown renderer** at `app/docs/[slug]/page.tsx`
   - Parse markdown from `docs/*.md` files
   - Syntax highlighting for code blocks (shiki or rehype-pretty-code)
   - Support tables, lists, headings, inline code, links
   - Generate table of contents from H2/H3 headings

2. **Docs layout** at `app/docs/layout.tsx`
   - Fixed sidebar (desktop) / collapsible (mobile)
   - Two groups: "User Guides" and "Reference"
   - Active page highlighted
   - Uses existing shadcn/ui components

3. **Static generation** for performance
   - `generateStaticParams` to pre-render all doc pages
   - No client-side markdown parsing

4. **Rewrite docs content**
   - Rewrite User Guides and Service Guides from user perspective
   - Polish Reference docs for AI/developer consumption
   - Add new docs: Customization, Deployment

5. **README update**
   - Shields.io badges for tech stack
   - Tighter copy, better formatting
   - Link to hosted docs

## UI/UX Requirements

- **Sidebar**: Fixed left (240px), scrollable, grouped sections with headers
- **Content area**: Max-width prose, good reading typography
- **Code blocks**: Dark background, language label, syntax colors
- **Table of contents**: Generated from H2/H3 within each doc page
- **Mobile**: Hamburger toggle for sidebar, full-width content
- **Theme**: Follows existing dark/light system
- **Navigation**: Prev/Next links at bottom of each doc page

## Integration Points

- Existing theme system (next-themes)
- Existing shadcn/ui components
- No auth required (public pages)
- No database, no API routes
- Static filesystem content

## Out of Scope

- Full-text search
- Doc versioning
- Comments/feedback
- Auto-generated API reference
- Interactive code playground
- i18n

## Success Criteria

1. All docs render at `/docs/[slug]` with syntax highlighting
2. Sidebar navigation works on desktop and mobile
3. User Guides are written from the buyer's perspective
4. Reference docs are clean and AI-consumable
5. README is professional with badges
6. `bun run build` succeeds with no errors
