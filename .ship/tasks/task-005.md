# Task 005: Create docs layout and dynamic [slug] page

## Description
Create the docs layout with sidebar and the dynamic page that renders markdown files. This wires everything together.

## Files
- `app/docs/layout.tsx` (create)
- `app/docs/[slug]/page.tsx` (create)

## Requirements

### app/docs/layout.tsx
1. Server component
2. Wraps children with a flex layout:
   - Sidebar on the left (DocsSidebar component)
   - Content area takes remaining space
3. Structure:
   ```
   <div className="flex min-h-screen">
     <DocsSidebar currentSlug={/* passed via context or prop */} />
     <main className="flex-1 min-w-0">{children}</main>
   </div>
   ```
4. Note: The sidebar needs the current slug to highlight active page. Since layout.tsx doesn't have access to params, use a client wrapper or pass slug differently. Alternative: make the sidebar highlight based on `usePathname()` in the client component instead of a prop.

### app/docs/[slug]/page.tsx
1. Server component
2. `generateStaticParams`: return all slugs from the doc registry
3. `generateMetadata`: return title as `"${doc.title} - ShipDeck Docs"` and description
4. Fetch doc content using `getDocBySlug(slug)`
5. If slug not found, call `notFound()` from `next/navigation`
6. Render:
   - Breadcrumb: `Docs > Category > Title`
   - Document title as H1
   - Table of contents component (on the right)
   - Rendered HTML content in a `<div>` with prose classes:
     ```
     prose dark:prose-invert max-w-none
     prose-headings:scroll-mt-20 prose-headings:font-semibold
     prose-a:text-primary prose-a:no-underline hover:prose-a:underline
     prose-code:before:content-none prose-code:after:content-none
     prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
     prose-pre:bg-[#282c34] prose-pre:border prose-pre:border-border
     prose-img:rounded-lg
     prose-table:overflow-x-auto
     ```
   - Prev/Next navigation at the bottom using `getAdjacentDocs()`
7. Layout: content area centered with TOC on the right
   ```
   <div className="flex gap-10">
     <article className="flex-1 min-w-0 max-w-3xl py-10 px-6 lg:px-10">
       {/* breadcrumb, title, content */}
     </article>
     <aside className="hidden xl:block w-56 py-10 flex-shrink-0">
       <TableOfContents toc={toc} />
     </aside>
   </div>
   ```

## Existing Code to Reference
- `app/(dashboard)/layout.tsx` (layout pattern)
- `app/docs/page.tsx` (existing hub page styling)

## Acceptance Criteria
- [ ] `/docs/getting-started` renders the Getting Started markdown
- [ ] `/docs/architecture` renders the Architecture markdown
- [ ] All 12 slugs generate static pages
- [ ] 404 for invalid slugs
- [ ] Sidebar highlights current page
- [ ] TOC renders on desktop
- [ ] Prev/Next navigation works
- [ ] Code blocks have syntax highlighting
- [ ] `bun run build` succeeds

## Dependencies
- Task 002 (lib/docs.ts)
- Task 003 (sidebar component)
- Task 004 (TOC component)

## Commit Message
feat: add docs layout and dynamic markdown renderer
