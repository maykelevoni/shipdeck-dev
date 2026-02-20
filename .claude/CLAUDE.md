# ShipDeck - Agent Instructions

## Project Workflow (CRITICAL - Read First!)

### Complete Implementation Workflow (For Each Feature)

1. **Study Phase** - Read the relevant skill from `.claude/skills/[skill-name]/SKILL.md`
2. **Task Creation Phase** - Add ALL subtasks to `tasks.md` under `[~] DOING` BEFORE implementing
3. **Implementation Phase** - Create/modify files according to the skill
4. **Review Phase** - CodeRabbit will check the implementation
5. **Commit Phase** - `git commit --no-attribution` (ALWAYS without attribution)
6. **Deploy Phase** - Deploy to Vercel, verify it works in production
7. **If Issues Found** - Add bug tasks to `[ ] NOT READY`, move back to `[~] DOING`

### Git Commit Format (CRITICAL!)

```bash
# ALWAYS use --no-attribution flag
git commit --no-attribution -m "feat: description"
```

**NEVER omit the `--no-attribution` flag!**

---

## Task Management (CRITICAL)

### Golden Rule: UPDATE TASKS.MD FIRST

**BEFORE starting ANY task, you MUST:**

1. Read `tasks.md`
2. Move the task from `[ ] NOT READY` to `[~] DOING` with your agent name and ISO timestamp
3. Only THEN start working on the implementation

```
WRONG:
→ Start working on task
→ Then update tasks.md

CORRECT:
→ Read tasks.md
→ Move task to [~] DOING | @your-agent | started:2025-02-05T12:00:00Z
→ Start working on task
```

### Task Status Values

| Status | Symbol | Meaning |
|--------|--------|---------|
| READY | [x] | Completed and ready |
| TESTING | [~] TESTING | Currently being tested by agent |
| DOING | [~] | Currently working on (includes agent name) |
| NOT READY | [ ] | Blocked or for later |

### Task Format

```
- [~] Task name | @agent-name | started:2025-02-05T12:00:00Z
- [ ] Task name | reason:blocked/description
- [x] Task name | completed:2025-02-05T12:30:00Z
```

---

## Project Stack

- **Framework**: Next.js 15+ with App Router
- **Language**: TypeScript strict mode
- **Package Manager**: Bun
- **Auth**: Clerk
- **Database**: Neon (PostgreSQL) with Drizzle ORM
- **Payments**: Stripe
- **Analytics**: PostHog
- **Deployment**: Vercel
- **Styling**: Tailwind CSS + shadcn/ui

---

## CRITICAL RULES (Always Follow)

### 1. DEV SERVER MUST RUN ON PORT 3000
**LAW:** Always kill any process on port 3000 before starting dev server.
```bash
netstat -ano | findstr ":3000" | findstr "LISTENING"
taskkill //F //PID <PID>
bun run dev
```

### 2. CSP CONFIGURATION FOR EXTERNAL SERVICES
**LAW:** When adding external services (auth, analytics, etc.), update `next.config.ts` CSP:

**For Clerk/Authentication:**
```typescript
"script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.clerk.accounts.dev https://*.clerk.com",
"connect-src 'self' https://*.clerk.accounts.dev https://*.clerk.com",
```

**For any new external domain, add to:**
- `script-src` → External JS files
- `connect-src` → API calls
- `frame-src` → Embedded iframes
- `style-src` → External stylesheets
- `img-src` → External images

**Failure to update CSP = broken feature that's hard to debug.**

### 3. IMAGES - NEVER USE PLACEHOLDERS
**LAW:** Use REAL images only (see /design skill)
- NO placeholder.com
- NO via.placeholder
- NO random Unsplash URLs
- Use specific Unsplash image IDs or real assets
- Use CSS gradients where appropriate

---

## Available Skills

| Skill | Command | Purpose |
|-------|---------|---------|
| Clerk | /clerk | Auth setup, user management, protected routes |
| Neon | /neon | Database, migrations, queries, Drizzle ORM |
| Stripe | /stripe | Payments, subscriptions, webhooks, checkout |
| PostHog | /posthog | Analytics, feature flags, event tracking |
| Resend | /resend | Email sending, React Email templates |
| API Routes | /api-routes | API route patterns with auth validation |
| shadcn | /shadcn | UI components (Button, Card, Input, etc.) |
| Design | /design | Image/design specialist - REAL images only |
| Landing Page | /landing-page | Dark-themed landing page sections |
| CodeRabbit | /coderabbit | AI code review integration |
| Ship | /ship | Spec-driven feature dev with isolated sub-agents |

**Each skill is in `.claude/skills/[skill-name]/SKILL.md`**

---

## Key Files (Quick Reference)

| File | Purpose |
|------|---------|
| `middleware.ts` | Clerk auth, protects `(dashboard)` routes |
| `lib/users.ts` | Clerk → Database sync utilities |
| `db/index.ts` | Drizzle database connection |
| `db/schema/users.ts` | User table definition |
| `app/api/checkout/route.ts` | Stripe checkout session creation |
| `app/api/portal/route.ts` | Stripe customer portal |
| `app/(dashboard)/layout.tsx` | Protected dashboard nav |

---

## Development Workflow

1. Create feature branch from main
2. Implement feature with relevant skill
3. Test with `/test`
4. Commit: `git commit --no-attribution -m "message"`
5. Deploy preview to Vercel
6. After merge, run security audit
