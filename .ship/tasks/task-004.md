# Task 004: Create table of contents component

## Description
Build an in-page table of contents component that shows H2/H3 links for the current doc page.

## Files
- `components/table-of-contents.tsx` (create)

## Requirements
1. Client component (`"use client"`)
2. Props: `toc: { text: string, slug: string, level: number }[]`
3. Render a list of anchor links to `#heading-slug`
   - H2: normal weight, no indent
   - H3: smaller text, indented with `pl-4`
4. Sticky positioning: `sticky top-20` on desktop
5. Title: "On this page" in small uppercase muted text
6. Smooth scroll behavior on click: `scrollIntoView({ behavior: "smooth" })`
7. Active section highlighting (scroll spy):
   - Use `IntersectionObserver` to track which heading is in view
   - Highlight the active heading with `text-primary font-medium`
   - Others: `text-muted-foreground hover:text-foreground`
8. Hidden on mobile (shown only on `xl:` breakpoint)
9. Max width: `w-56`
10. If TOC is empty (no headings), render nothing

## Existing Code to Reference
- No direct equivalent, but follow same styling patterns as sidebar

## Acceptance Criteria
- [ ] Renders TOC from heading data
- [ ] H3 items are indented under H2
- [ ] Clicking a link scrolls to the heading
- [ ] Active section is highlighted during scroll
- [ ] Hidden on mobile and tablet
- [ ] Renders nothing when TOC is empty

## Dependencies
- None (standalone component, but tested with Task 005)

## Commit Message
feat: add table of contents component for docs
