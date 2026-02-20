# Task 001: Install dependencies and configure Tailwind typography

## Description
Install all markdown processing packages and add the typography plugin to Tailwind. This is the foundation for all other tasks.

## Files
- `package.json` (modify — new dependencies added by bun)
- `tailwind.config.ts` (modify — add typography plugin)

## Requirements
1. Install packages: `unified`, `remark-parse`, `remark-gfm`, `remark-rehype`, `rehype-stringify`, `rehype-pretty-code`, `rehype-slug`, `rehype-autolink-headings`, `shiki`, `@tailwindcss/typography`
2. Add `require("@tailwindcss/typography")` to the `plugins` array in `tailwind.config.ts`
3. Verify `bun run build` still works after changes

## Existing Code to Reference
- `tailwind.config.ts` (current config structure)
- `package.json` (current dependencies)

## Acceptance Criteria
- [ ] All packages installed successfully
- [ ] Typography plugin added to Tailwind config
- [ ] `bun run build` passes

## Dependencies
- None (first task)

## Commit Message
feat: add markdown rendering and typography dependencies
