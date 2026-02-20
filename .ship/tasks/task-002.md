# Task 002: Create markdown processing library (lib/docs.ts)

## Description
Create the core utility file that handles reading markdown files from `docs/`, processing them through the unified pipeline with syntax highlighting, and extracting table of contents.

## Files
- `lib/docs.ts` (create)

## Requirements
1. Define the docs registry — an array mapping slugs to file names, titles, descriptions, and categories:
   - Categories: `"user-guides"`, `"service-guides"`, `"reference"`
   - Each entry: `{ slug, file, title, description, category }`
   - Include all 12 docs (getting-started, tutorial, customization, deployment, clerk, neon, stripe, posthog, resend, architecture, codebase, security)

2. Implement `getDocBySlug(slug: string)`:
   - Read the markdown file from `docs/` directory using `fs.readFileSync`
   - Use `path.join(process.cwd(), "docs", doc.file)` to resolve the file path
   - Process through unified pipeline:
     - `remark-parse` → `remark-gfm` → `remark-rehype` (with `allowDangerousHtml: true`) → `rehype-pretty-code` (with `theme: "one-dark-pro"`) → `rehype-slug` → `rehype-stringify` (with `allowDangerousHtml: true`)
   - Return `{ content: string, meta: DocMeta, toc: TocItem[] }`

3. Implement `getAllDocs()`:
   - Return the full docs registry array

4. Implement `getDocsByCategory(category: string)`:
   - Filter docs by category

5. Implement `generateToc(markdown: string)`:
   - Parse markdown string for H2 and H3 headings using regex
   - Return array of `{ text: string, slug: string, level: number }`
   - Slug generation: lowercase, replace spaces with hyphens, remove special chars

6. Implement `getAdjacentDocs(slug: string)`:
   - Return `{ prev: DocMeta | null, next: DocMeta | null }` based on position in registry

7. Export TypeScript types: `DocMeta`, `TocItem`, `DocContent`

## Existing Code to Reference
- `lib/users.ts` (pattern for utility files)

## Acceptance Criteria
- [ ] All functions exported and typed
- [ ] Markdown renders to HTML with syntax highlighting
- [ ] TOC correctly extracts H2/H3 headings
- [ ] Adjacent doc navigation works
- [ ] TypeScript compiles without errors

## Dependencies
- Task 001 (packages must be installed)

## Commit Message
feat: add markdown processing library for docs
