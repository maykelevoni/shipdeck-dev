# Technical Plan: Documentation Site & README Update

## Section 1: Architecture Integration

### Approach
Build a server-side markdown rendering pipeline using `unified` + `remark` + `rehype` with syntax highlighting via `rehype-pretty-code` (powered by `shiki`). Docs are statically generated at build time using `generateStaticParams`. Styling uses `@tailwindcss/typography` prose classes.

### New Routes
```
app/docs/
├── page.tsx              # Hub page (UPDATE existing)
├── layout.tsx            # NEW - sidebar layout for all docs pages
└── [slug]/
    └── page.tsx          # NEW - dynamic markdown renderer
```

### Slug → File Mapping
The existing markdown files are uppercase (`GETTING-STARTED.md`). We need a mapping:

```typescript
const docs = [
  // User Guides
  { slug: "getting-started", file: "GETTING-STARTED.md", title: "Getting Started", category: "user-guides" },
  { slug: "tutorial", file: "TUTORIAL.md", title: "Tutorial", category: "user-guides" },
  { slug: "customization", file: "CUSTOMIZATION.md", title: "Customization", category: "user-guides" },
  { slug: "deployment", file: "DEPLOYMENT.md", title: "Deployment", category: "user-guides" },
  // Service Guides
  { slug: "clerk", file: "CLERK.md", title: "Authentication (Clerk)", category: "service-guides" },
  { slug: "neon", file: "NEON.md", title: "Database (Neon)", category: "service-guides" },
  { slug: "stripe", file: "STRIPE.md", title: "Payments (Stripe)", category: "service-guides" },
  { slug: "posthog", file: "POSTHOG.md", title: "Analytics (PostHog)", category: "service-guides" },
  { slug: "resend", file: "RESEND.md", title: "Email (Resend)", category: "service-guides" },
  // Reference
  { slug: "architecture", file: "ARCHITECTURE.md", title: "Architecture", category: "reference" },
  { slug: "codebase", file: "CODEBASE.md", title: "Codebase Reference", category: "reference" },
  { slug: "security", file: "SECURITY.md", title: "Security", category: "reference" },
];
```

## Section 2: Dependencies

### New packages needed
```bash
bun add unified remark-parse remark-gfm remark-rehype rehype-stringify rehype-pretty-code shiki @tailwindcss/typography
```

### Why each package
| Package | Purpose |
|---------|---------|
| `unified` | Markdown processing pipeline |
| `remark-parse` | Parse markdown to AST |
| `remark-gfm` | GitHub Flavored Markdown (tables, strikethrough, etc.) |
| `remark-rehype` | Convert markdown AST to HTML AST |
| `rehype-stringify` | Serialize HTML AST to string |
| `rehype-pretty-code` | Syntax highlighting via shiki |
| `shiki` | Syntax highlighting engine (peer dep of rehype-pretty-code) |
| `@tailwindcss/typography` | Prose classes for beautiful markdown rendering |

## Section 3: Markdown Processing

### lib/docs.ts — Core utilities
```typescript
// 1. getDocBySlug(slug) → { content: string, title: string, toc: TocItem[] }
//    - Reads markdown file from docs/ directory
//    - Processes through unified pipeline
//    - Extracts table of contents from H2/H3 headings
//    - Returns rendered HTML string

// 2. getAllDocs() → DocMeta[]
//    - Returns all docs with slug, title, category for navigation

// 3. generateToc(markdown) → TocItem[]
//    - Parses headings for table of contents sidebar
```

### Processing pipeline
```
markdown string
  → remark-parse (parse to AST)
  → remark-gfm (tables, strikethrough)
  → remark-rehype (markdown AST → HTML AST)
  → rehype-pretty-code (syntax highlighting)
  → rehype-slug (add IDs to headings for TOC links)
  → rehype-stringify (HTML string)
  → render via dangerouslySetInnerHTML with prose classes
```

## Section 4: Frontend Components

### app/docs/layout.tsx — Docs Layout
- Server component (no "use client" needed for basic layout)
- Fixed sidebar on desktop (w-64), hidden on mobile
- Mobile: hamburger button that opens sidebar as overlay
- Sidebar content:
  - ShipDeck logo + "Docs" link back to hub
  - "User Guides" section header with links
  - "Service Guides" section header with links
  - "Reference" section header with links
  - Active page highlighted with primary color + left border
- Content area: `max-w-3xl mx-auto` with prose styling

### app/docs/[slug]/page.tsx — Doc Page
- Server component
- `generateStaticParams` returns all slugs
- `generateMetadata` for SEO titles
- Renders: breadcrumb, title, table of contents, rendered HTML content
- Bottom: prev/next navigation links

### components/docs-sidebar.tsx — Sidebar Component
- Client component (for mobile toggle state)
- Receives current slug as prop
- Groups navigation items by category
- Highlights active page
- Mobile: sheet/overlay with close button

### components/table-of-contents.tsx — TOC Component
- Client component (for scroll spy)
- Renders H2/H3 links from the current doc
- Highlights currently visible section
- Sticky on desktop (right side or within content)

## Section 5: Styling

### Tailwind Typography Setup
Add `@tailwindcss/typography` plugin to `tailwind.config.ts`:
```typescript
plugins: [require("@tailwindcss/typography")],
```

### Prose Customization
Use Tailwind prose classes with dark mode support:
```
prose dark:prose-invert prose-headings:scroll-mt-20
prose-code:before:content-none prose-code:after:content-none
prose-pre:bg-[#1e1e2e] prose-pre:border prose-pre:border-border
```

### Code Block Styling
rehype-pretty-code generates styled `<pre>` and `<code>` blocks. We need minimal CSS for:
- Line numbers (optional)
- Language label in top-right corner
- Dark background matching theme
- Proper border radius and padding

## Section 6: Content Changes

### New Docs to Create
1. `docs/CUSTOMIZATION.md` — How to make ShipDeck yours
   - Changing app name and branding
   - Modifying the landing page
   - Adding dashboard pages
   - Adding database tables
   - Creating API routes
   - Modifying the theme

2. `docs/DEPLOYMENT.md` — Deploy to production
   - Vercel deployment steps
   - Environment variables for production
   - Production webhook setup (Stripe, Clerk)
   - Custom domain configuration
   - Post-deploy verification checklist

### Docs to Rewrite (user perspective)
3. `docs/GETTING-STARTED.md` — Rewrite from "You just bought ShipDeck..."
4. `docs/TUTORIAL.md` — Step-by-step first feature tutorial
5. `docs/CLERK.md` — "Set up auth for YOUR app"
6. `docs/NEON.md` — "Set up your database"
7. `docs/STRIPE.md` — "Accept payments in your app"
8. `docs/POSTHOG.md` — "Add analytics to your app"
9. `docs/RESEND.md` — "Send emails from your app"

### Docs to Polish (keep technical, improve structure)
10. `docs/ARCHITECTURE.md` — Clean up headings, add language tags to all code blocks
11. `docs/CODEBASE.md` — Ensure consistent formatting
12. `docs/SECURITY.md` — Ensure consistent formatting

### Hub Page Update
13. `app/docs/page.tsx` — Update categories to match new structure (User Guides / Service Guides / Reference), fix security link href

### README Update
14. `README.md` — Add badges, tighten copy, link to docs site

## Section 7: File Map

### Files to CREATE
| File | Purpose |
|------|---------|
| `lib/docs.ts` | Markdown processing utilities |
| `app/docs/layout.tsx` | Docs layout with sidebar |
| `app/docs/[slug]/page.tsx` | Dynamic markdown renderer |
| `components/docs-sidebar.tsx` | Navigation sidebar component |
| `components/table-of-contents.tsx` | In-page TOC component |
| `docs/CUSTOMIZATION.md` | New: Customization guide |
| `docs/DEPLOYMENT.md` | New: Deployment guide |

### Files to MODIFY
| File | Change |
|------|--------|
| `package.json` | Add markdown/typography dependencies |
| `tailwind.config.ts` | Add typography plugin |
| `app/docs/page.tsx` | Update categories, fix links |
| `docs/GETTING-STARTED.md` | Rewrite for users |
| `docs/TUTORIAL.md` | Rewrite for users |
| `docs/CLERK.md` | Rewrite for users |
| `docs/NEON.md` | Rewrite for users |
| `docs/STRIPE.md` | Rewrite for users |
| `docs/POSTHOG.md` | Rewrite for users |
| `docs/RESEND.md` | Rewrite for users |
| `docs/ARCHITECTURE.md` | Polish formatting |
| `docs/CODEBASE.md` | Polish formatting |
| `docs/SECURITY.md` | Polish formatting |
| `README.md` | Modernize with badges |

### Total: 7 new files, 15 modified files
