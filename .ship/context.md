# Context: Open-Source Release

## Key Decisions
- License: AGPL-3.0 (Postiz/Firecrawl model — protects against closed-source hosting)
- Git history: Fresh initial commit (old history has secrets in .env.local)
- Keep `.claude/` directory (AI workflow is a feature/differentiator)
- Keep `.ship/` directory as examples of spec-driven development
- GitHub: `maykelevoni` (github.com/maykelevoni/shipdeck-dev)
- Monetization: open source + paid cloud service (future)
- Target: developers & indie hackers, not non-technical founders

## Architecture Notes
- No code changes needed — only config, docs, and community files
- 11 new/modified files, 2 file moves
- Fresh git init after all changes (user must rotate API keys first)
- Existing CI workflow (.github/workflows/ci.yml) stays as-is
