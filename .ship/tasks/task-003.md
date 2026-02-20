# Task 003: Create docs sidebar component

## Description
Build the navigation sidebar for the docs section. Client component with mobile toggle support.

## Files
- `components/docs-sidebar.tsx` (create)

## Requirements
1. Client component (`"use client"`)
2. Props: `currentSlug: string`
3. Import doc registry from `lib/docs.ts` — but since this is a client component, pass the navigation data as a prop or use a static import of just the metadata (not the file-reading functions). Define the nav structure inline or import from a shared config.
4. Render three sections with headers:
   - "User Guides" — getting-started, tutorial, customization, deployment
   - "Service Guides" — clerk, neon, stripe, posthog, resend
   - "Reference" — architecture, codebase, security
5. Each item is a `<Link>` to `/docs/[slug]`
6. Active page: highlighted with `bg-primary/10 text-primary font-medium border-l-2 border-primary`
7. Inactive: `text-muted-foreground hover:text-foreground`
8. Section headers: uppercase, small, muted text with spacing
9. Mobile behavior:
   - Hidden by default on mobile (`hidden lg:block`)
   - Toggle button (hamburger icon from lucide) shown on mobile
   - When toggled, sidebar appears as fixed overlay with backdrop
   - Close button inside overlay
10. Desktop: fixed sidebar, `w-64`, full height, scrollable, border-right
11. Top of sidebar: "Documentation" heading that links back to `/docs`
12. Use existing shadcn/ui Button component for toggle

## Existing Code to Reference
- `app/(dashboard)/layout.tsx` (pattern for sidebar layouts)
- `components/ui/button.tsx` (Button component)

## Acceptance Criteria
- [ ] Sidebar renders with three grouped sections
- [ ] Active page is visually highlighted
- [ ] Mobile toggle shows/hides sidebar overlay
- [ ] Links navigate to correct doc pages
- [ ] Follows existing design system (colors, spacing)

## Dependencies
- Task 002 (needs doc registry for navigation items)

## Commit Message
feat: add docs sidebar navigation component
