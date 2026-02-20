# Contributing to ShipDeck

Thanks for your interest in contributing! This guide will help you get started.

## Development Setup

```bash
# Clone the repo
git clone https://github.com/maykelevoni/shipdeck-dev.git
cd shipdeck

# Install dependencies
bun install

# Set up environment variables
cp .env.local.example .env.local
# Fill in your API keys (all services have free tiers)

# Push database schema
bun run db:push

# Start dev server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to verify everything works.

## Branch Naming

Use descriptive branch names with a prefix:

- `feat/description` — New features
- `fix/description` — Bug fixes
- `docs/description` — Documentation changes
- `refactor/description` — Code refactoring

## Commit Messages

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add user profile page
fix: resolve checkout redirect loop
docs: update Stripe setup guide
refactor: simplify auth middleware
```

## Code Style

- **TypeScript** strict mode — no `any` types
- **Tailwind CSS** for styling — no custom CSS unless necessary
- **shadcn/ui** components — use existing components before creating new ones
- **Bun** as package manager — do not use npm or yarn

## Pull Request Process

1. Fork the repo and create your branch from `main`
2. Make your changes and ensure `bun run build` passes
3. Run `bun run lint` and fix any issues
4. Write a clear PR description explaining what and why
5. Submit the PR and wait for review

## AI Skills System

ShipDeck includes an AI-powered development workflow. Skills live in `.claude/skills/[name]/SKILL.md`. To add a new skill:

1. Create a directory under `.claude/skills/your-skill-name/`
2. Add a `SKILL.md` file following the pattern of existing skills
3. Register it in `.claude/CLAUDE.md` under Available Skills

## Reporting Issues

Use [GitHub Issues](https://github.com/maykelevoni/shipdeck-dev/issues) with the provided templates for bug reports and feature requests.

## License

By contributing, you agree that your contributions will be licensed under the [AGPL-3.0 License](LICENSE).
