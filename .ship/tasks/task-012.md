# Task 012: Build verification and final polish

## Description
Verify everything works together. Run the build, check all doc pages render, fix any issues.

## Files
- Any files that need fixing based on build results

## Requirements
1. Run `bun run build` and fix any errors
2. Run `bun run dev` and verify:
   - `/docs` hub page loads with correct categories
   - Each of the 12 doc pages loads at `/docs/[slug]`:
     - `/docs/getting-started`
     - `/docs/tutorial`
     - `/docs/customization`
     - `/docs/deployment`
     - `/docs/clerk`
     - `/docs/neon`
     - `/docs/stripe`
     - `/docs/posthog`
     - `/docs/resend`
     - `/docs/architecture`
     - `/docs/codebase`
     - `/docs/security`
   - Sidebar navigation works and highlights active page
   - Code blocks have syntax highlighting
   - Table of contents renders on desktop
   - Prev/Next navigation works
   - Mobile sidebar toggle works
   - Dark/light mode works for prose content
3. Fix any rendering issues (tables, code blocks, links)
4. Verify README renders correctly (preview markdown)

## Existing Code to Reference
- All files created/modified in previous tasks

## Acceptance Criteria
- [ ] `bun run build` succeeds with no errors
- [ ] All 12 doc pages render correctly
- [ ] Sidebar, TOC, and navigation all functional
- [ ] Code syntax highlighting works
- [ ] Dark/light mode works
- [ ] Mobile responsive
- [ ] README looks good

## Dependencies
- All previous tasks (001-011)

## Commit Message
fix: docs build verification and polish
