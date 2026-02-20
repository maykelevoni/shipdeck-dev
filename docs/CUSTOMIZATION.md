# Customization Guide

ShipDeck is your starting point -- here's how to make it yours. This guide walks you through the most common changes: renaming the app, editing the landing page, adding dashboard pages, creating database tables, building API routes, and tweaking the theme.

---

## 1. Change Your App Name & Branding

Your app name appears in three places. Update all of them to replace "ShipDeck" with your own name.

### Root Layout Metadata

Open `app/layout.tsx` and change the `metadata` export:

```typescript
// app/layout.tsx

export const metadata: Metadata = {
  title: "YourApp",
  description: "Your app description here",
};
```

### App Config

Open `lib/config.ts` and update the `appMetadata` object:

```typescript
// lib/config.ts

export const appMetadata = {
  name: "YourApp",
  description: "Your app description here",
  url: getAppUrl(),
};
```

### Landing Page Header & Footer

Open `app/page.tsx` and find the header (around line 19) and footer (around line 477). Replace both instances of the name:

```tsx
// app/page.tsx — Header
<span className="font-semibold tracking-tight">YourApp</span>

// app/page.tsx — Footer
<span className="font-semibold">YourApp</span>

// app/page.tsx — Footer copyright
<div className="text-sm text-muted-foreground">
  © 2026 YourApp. All rights reserved.
</div>
```

### Dashboard Navigation

Open `app/(dashboard)/layout.tsx` and update the nav brand:

```tsx
// app/(dashboard)/layout.tsx

<Link href="/" className="text-xl font-bold">
  YourApp
</Link>
```

### Favicon

Replace the favicon file at `app/favicon.ico` with your own. If you want to use an SVG icon instead, add an `app/icon.svg` file and Next.js will pick it up automatically.

---

## 2. Customize the Landing Page

The entire landing page lives in a single file: `app/page.tsx`. It is divided into clearly labeled sections with comment markers like `{/* ========== HERO ========== */}`.

### Section Breakdown

| Section | What It Contains | Line Range |
|---------|-----------------|------------|
| Header | Logo, nav links, sign-in/sign-up buttons | Top of file |
| Hero | Headline, subheadline, CTA buttons, terminal visual | `pt-32 pb-20` section |
| Tech Stack | Logo strip (Next.js, TypeScript, Clerk, etc.) | `py-10 border-y` section |
| Features | Six feature cards with icons | `id="features"` section |
| How It Works | Three-step process | `bg-muted/30` section |
| Comparison | ShipDeck vs. from scratch table | Comparison section |
| Testimonials | Three review cards | Testimonials section |
| /ship Workflow | AI workflow showcase | `id="ship"` section |
| Pricing | Price card with feature list | `id="pricing"` section |
| FAQ | Expandable question/answer list | FAQ section |
| Final CTA | Bottom call-to-action | `py-32` section |
| Footer | Links and copyright | Footer section |

### Edit the Hero

Find the hero section and change the headline and subtext:

```tsx
// app/page.tsx — Hero section

<h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
  Your headline{" "}
  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70">
    goes here
  </span>
</h1>

<p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
  Your subheadline that describes what your app does.
</p>
```

### Edit the Features

The features section uses a mapped array. Modify the objects to change what appears on each card:

```tsx
// app/page.tsx — Features section

{[
  { icon: Shield, title: "Your Feature", desc: "Description here", badge: "Tool Name" },
  { icon: Database, title: "Another Feature", desc: "Description here", badge: "Tool Name" },
  // ... add or remove entries as needed
].map((feature) => (
  // card rendering code
))}
```

### Change the Price

The pricing section displays `$99`. To change it, update two things:

1. The displayed price in `app/page.tsx`:

```tsx
// app/page.tsx — Pricing section

<span className="text-5xl md:text-6xl font-bold">$149</span>
<span className="text-muted-foreground">one-time</span>
```

2. The actual Stripe price in your `.env.local`. Create a new price in your Stripe dashboard and update:

```bash
# .env.local
NEXT_PUBLIC_STRIPE_PRICE_ID=price_your_new_price_id
```

### Edit the FAQ

The FAQ uses a `<details>` element. Add, remove, or change questions by editing the array:

```tsx
// app/page.tsx — FAQ section

{[
  { q: "Your question?", a: "Your answer." },
  { q: "Another question?", a: "Another answer." },
].map((item) => (
  // accordion rendering code
))}
```

---

## 3. Add a Dashboard Page

All authenticated pages live inside `app/(dashboard)/`. The `(dashboard)` route group shares a layout with navigation, theme toggle, and user button. Any page you add here is automatically protected by Clerk middleware.

### Step 1: Create the Page File

Create a new file at `app/(dashboard)/projects/page.tsx`:

```tsx
// app/(dashboard)/projects/page.tsx

import { auth } from "@clerk/nextjs/server"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default async function ProjectsPage() {
  const { userId } = await auth()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-muted-foreground">Manage your projects here.</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="border-dashed border-2 flex items-center justify-center min-h-[200px]">
          <CardContent className="text-center">
            <p className="text-muted-foreground">No projects yet. Create your first one.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
```

### Step 2: Add to the Navigation

Open `app/(dashboard)/layout.tsx` and add a link to the nav:

```tsx
// app/(dashboard)/layout.tsx

<div className="flex gap-4 text-sm">
  <Link
    href="/dashboard"
    className="text-muted-foreground hover:text-foreground transition-colors"
  >
    Dashboard
  </Link>
  <Link
    href="/projects"
    className="text-muted-foreground hover:text-foreground transition-colors"
  >
    Projects
  </Link>
  <Link
    href="/billing"
    className="text-muted-foreground hover:text-foreground transition-colors"
  >
    Billing
  </Link>
  <Link
    href="/settings"
    className="text-muted-foreground hover:text-foreground transition-colors"
  >
    Settings
  </Link>
</div>
```

The route is already protected. The middleware in `middleware.ts` protects `/dashboard(.*)`, `/settings(.*)`, and `/billing(.*)` by default. If your new page is outside these patterns, add it:

```typescript
// middleware.ts

const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/settings(.*)",
  "/billing(.*)",
  "/projects(.*)", // Add your new route
]);
```

---

## 4. Add a Database Table

ShipDeck uses Drizzle ORM with Neon PostgreSQL. Schema files live in `db/schema/` and are exported through `db/schema/index.ts`.

### Step 1: Create the Schema File

Create `db/schema/projects.ts`:

```typescript
// db/schema/projects.ts

import { pgTable, text, timestamp, uuid, boolean } from "drizzle-orm/pg-core";
import { users } from "./users";

export const projects = pgTable("projects", {
  id: uuid("id").primaryKey().defaultRandom(),
  clerkId: text("clerk_id")
    .notNull()
    .references(() => users.clerkId, { onDelete: "cascade" }),
  name: text("name").notNull(),
  description: text("description"),
  isPublic: boolean("is_public").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;
```

### Step 2: Export from the Index

Open `db/schema/index.ts` and add your new schema:

```typescript
// db/schema/index.ts

export * from "./users";
export * from "./purchases";
export * from "./subscriptions";
export * from "./notifications";
export * from "./audit-logs";
export * from "./projects"; // Add this line
```

### Step 3: Push to the Database

Run the Drizzle push command to apply your schema changes to the database:

```bash
bun run db:push
```

This connects to your Neon database using the `DATABASE_URL` from `.env.local` and creates the table.

### Step 4: Query with Drizzle

Import `db` from `@/db` and your schema to run queries:

```typescript
import { db } from "@/db";
import { projects } from "@/db/schema";
import { eq } from "drizzle-orm";

// Insert a new project
await db.insert(projects).values({
  clerkId: userId,
  name: "My Project",
  description: "A new project",
});

// Get all projects for a user
const userProjects = await db
  .select()
  .from(projects)
  .where(eq(projects.clerkId, userId));

// Update a project
await db
  .update(projects)
  .set({ name: "Updated Name", updatedAt: new Date() })
  .where(eq(projects.id, projectId));

// Delete a project
await db.delete(projects).where(eq(projects.id, projectId));
```

---

## 5. Create an API Route

API routes live in `app/api/`. Each route is a file that exports HTTP method handlers (`GET`, `POST`, `PUT`, `DELETE`).

### Auth Check Pattern

ShipDeck uses Clerk's `auth()` function to protect API routes. Here is the pattern used throughout the codebase:

```typescript
// app/api/projects/route.ts

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userProjects = await db
    .select()
    .from(projects)
    .where(eq(projects.clerkId, userId));

  return NextResponse.json(userProjects);
}

export async function POST(req: NextRequest) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { name, description } = await req.json();

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const [newProject] = await db
      .insert(projects)
      .values({
        clerkId: userId,
        name,
        description: description || null,
      })
      .returning();

    return NextResponse.json(newProject, { status: 201 });
  } catch (error) {
    console.error("Failed to create project:", error);
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}
```

### Dynamic Routes

For routes that need a specific resource ID, create a folder with brackets:

```typescript
// app/api/projects/[id]/route.ts

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const [project] = await db
    .select()
    .from(projects)
    .where(and(eq(projects.id, id), eq(projects.clerkId, userId)));

  if (!project) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(project);
}
```

---

## 6. Modify the Theme

ShipDeck uses CSS custom properties defined in `app/globals.css`. The theme is dark by default and supports light mode through the `.dark` class (managed by `next-themes`).

### CSS Variables

Open `app/globals.css` to see all theme variables:

```css
/* app/globals.css */

@layer base {
  :root {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --primary: 263.4 70% 50.4%;       /* Purple — this is your brand color */
    --primary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --border: 217.2 32.6% 17.5%;
    --ring: 263.4 70% 50.4%;
    --radius: 0.5rem;
    /* ... other variables */
  }
}
```

Values use HSL format: `hue saturation% lightness%` (without commas -- this is Tailwind's convention).

### Change the Primary Color

To change your brand color from purple to blue, update `--primary` in both `:root` and `.dark`:

```css
/* app/globals.css */

:root {
  --primary: 217 91% 60%;             /* Blue */
  --primary-foreground: 210 40% 98%;
  --ring: 217 91% 60%;                /* Match ring to primary */
  --accent: 217 91% 60%;              /* Match accent to primary */
}

.dark {
  --primary: 217 91% 60%;
  --ring: 217 91% 60%;
  --accent: 217 91% 60%;
}
```

Common color values you can use:

| Color | HSL Value |
|-------|-----------|
| Blue | `217 91% 60%` |
| Green | `142 71% 45%` |
| Red | `0 84% 60%` |
| Orange | `25 95% 53%` |
| Pink | `330 81% 60%` |
| Purple (default) | `263.4 70% 50.4%` |

### Change the Border Radius

The `--radius` variable controls the roundness of all components (buttons, cards, inputs). Update it in `:root`:

```css
:root {
  --radius: 0.75rem;  /* More rounded */
  /* or */
  --radius: 0.25rem;  /* More squared */
  /* or */
  --radius: 0rem;     /* Fully sharp corners */
}
```

### Change Fonts

The default font is set on the `<body>` element. To use a custom font, install it and update `app/layout.tsx`:

```tsx
// app/layout.tsx

import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <PostHogProvider>
        <html lang="en" suppressHydrationWarning>
          <body className={`${inter.className} antialiased`}>
            <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
              {children}
              <Toaster />
            </ThemeProvider>
          </body>
        </html>
      </PostHogProvider>
    </ClerkProvider>
  );
}
```

You can swap `Inter` for any Google Font: `Poppins`, `DM_Sans`, `Geist`, `Plus_Jakarta_Sans`, and so on. Import it the same way and apply the `className` to `<body>`.
