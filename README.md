# ShipDeck

**Ship your SaaS in days, not weeks.**

[![GitHub stars](https://img.shields.io/github/stars/shipdeck/shipdeck?style=social)](https://github.com/maykelevoni/shipdeck-dev)
![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-AGPL--3.0-blue)

An open-source, production-ready Next.js 15 boilerplate with authentication, database, payments, email, analytics, and an AI-powered development workflow — all connected and working out of the box.

## What's Included

- **Authentication** — Social logins, protected routes, user management (Clerk)
- **Database** — Type-safe PostgreSQL with migrations (Neon + Drizzle ORM)
- **Payments** — One-time checkout, customer portal, webhooks (Stripe)
- **Email** — Transactional emails with React templates (Resend)
- **Analytics** — Event tracking, funnels, feature flags (PostHog)
- **Error Tracking** — Automatic error capture (Sentry)
- **File Upload** — Direct uploads to cloud storage (Vercel Blob)
- **UI Components** — Beautiful, accessible components (shadcn/ui)
- **Landing Page** — Conversion-optimized with pricing, FAQ, testimonials
- **AI Dev Workflow** — Spec-driven feature development with `/ship`

## Quick Start

```bash
# 1. Install dependencies
bun install

# 2. Set up environment variables
cp .env.local.example .env.local
# Fill in your API keys (all services have free tiers)

# 3. Push database schema
bun run db:push

# 4. Start dev server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) and you're ready to build.

See the [full setup guide](docs/GETTING-STARTED.md) for detailed instructions on configuring each service.

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Auth | Clerk |
| Database | Neon (PostgreSQL) + Drizzle ORM |
| Payments | Stripe |
| Analytics | PostHog |
| Email | Resend |
| Error Tracking | Sentry |
| Deployment | Vercel |
| Package Manager | Bun |
| Styling | Tailwind CSS + shadcn/ui |

## Project Structure

```
shipdeck/
├── app/
│   ├── (dashboard)/      # Protected routes (auth required)
│   ├── api/              # API endpoints (checkout, webhooks, user, etc.)
│   ├── docs/             # Documentation pages
│   ├── sign-in/          # Authentication pages
│   └── page.tsx          # Landing page
├── components/           # React components (UI, providers, features)
├── db/                   # Database schema and migrations (Drizzle)
├── docs/                 # Documentation (markdown)
├── lib/                  # Utilities (auth, email, rate-limit, etc.)
└── middleware.ts         # Route protection (Clerk)
```

## Documentation

| Guide | Description |
|-------|-------------|
| [Getting Started](docs/GETTING-STARTED.md) | Set up ShipDeck and start building |
| [Tutorial](docs/TUTORIAL.md) | Build your first feature step by step |
| [Customization](docs/CUSTOMIZATION.md) | Branding, landing page, themes |
| [Deployment](docs/DEPLOYMENT.md) | Deploy to Vercel and go live |
| [Authentication](docs/CLERK.md) | Set up Clerk for your app |
| [Database](docs/NEON.md) | Neon + Drizzle ORM |
| [Payments](docs/STRIPE.md) | Accept payments with Stripe |
| [Analytics](docs/POSTHOG.md) | Track events with PostHog |
| [Email](docs/RESEND.md) | Send emails with Resend |
| [Architecture](docs/ARCHITECTURE.md) | Codebase structure and data flows |
| [Security](docs/SECURITY.md) | Security features and best practices |

## Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details on:

- Setting up the development environment
- Branch naming and commit conventions
- Submitting pull requests
- Adding new AI skills (`.claude/skills/`)

## Community

- [GitHub Issues](https://github.com/maykelevoni/shipdeck-dev/issues) — Bug reports and feature requests
- [GitHub Discussions](https://github.com/maykelevoni/shipdeck-dev/discussions) — Questions, ideas, and show & tell

## Self-Hosting

ShipDeck is fully open source under AGPL-3.0. You can self-host and run it for free. Clone the repo, set up your API keys (all services have free tiers), and you're ready to build.

## License

[AGPL-3.0](LICENSE) — You're free to use, modify, and distribute this software. If you offer it as a network service, you must make your source code available under the same license.
