# Tutorial: Build Your First Feature

In this tutorial, you will build a **Bookmarks** feature on top of ShipDeck. Users will be able to save bookmarks with a title and URL, view their saved list, and delete entries they no longer need.

Along the way, you will touch every layer of the stack:

1. Define a database table with Drizzle ORM
2. Create a protected API route
3. Build a dashboard page with shadcn/ui components
4. Wire the frontend to the backend
5. Track usage events with PostHog

By the end, you will understand how to add any feature to ShipDeck. The whole thing takes about 20 minutes.

---

## Before You Start

Make sure you have completed the [Getting Started](./GETTING-STARTED.md) guide. Your dev server should be running at `http://localhost:3000` and you should be able to sign in.

---

## Step 1: Add a Database Table

Every feature in ShipDeck starts with the data model. You will define a `bookmarks` table using Drizzle ORM, following the same pattern as the existing `notifications` and `purchases` tables.

### Create the schema file

Create a new file at `db/schema/bookmarks.ts`:

```typescript
// db/schema/bookmarks.ts

import { pgTable, text, timestamp, uuid, index } from "drizzle-orm/pg-core";
import { users } from "./users";

export const bookmarks = pgTable("bookmarks", {
  id: uuid("id").primaryKey().defaultRandom(),
  clerkId: text("clerk_id")
    .notNull()
    .references(() => users.clerkId, { onDelete: "cascade" }),
  title: text("title").notNull(),
  url: text("url").notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  clerkIdIdx: index("bookmarks_clerk_id_idx").on(table.clerkId),
  createdAtIdx: index("bookmarks_created_at_idx").on(table.createdAt),
}));

export type Bookmark = typeof bookmarks.$inferSelect;
export type NewBookmark = typeof bookmarks.$inferInsert;
```

Here is what is happening:

- **`id`** -- A UUID primary key, auto-generated for each row.
- **`clerkId`** -- Links the bookmark to a user. The `references` call sets up a foreign key to the `users` table with cascade delete, so if a user is removed, their bookmarks go with them.
- **`title`** and **`url`** -- The bookmark data itself.
- **`description`** -- An optional note about the bookmark.
- **`createdAt`** -- Automatically set to the current time on insert.
- **Indexes** -- Speed up queries that filter by user or sort by date.

### Export it from the schema index

Open `db/schema/index.ts` and add your new export:

```typescript
// db/schema/index.ts

export * from "./users";
export * from "./purchases";
export * from "./subscriptions";
export * from "./notifications";
export * from "./audit-logs";
export * from "./bookmarks"; // Add this line
```

### Push the schema to your database

Run the migration command to create the new table in Neon:

```bash
bun run db:push
```

You should see output confirming the `bookmarks` table was created. If you want to verify, run `bun run db:studio` and check that the table appears.

---

## Step 2: Create an API Route

Next, you need endpoints for creating, reading, and deleting bookmarks. ShipDeck uses Next.js App Router API routes with Clerk authentication.

### Create a helper library

First, create a library file that handles all bookmark database operations. This keeps your API route clean.

Create `lib/bookmarks.ts`:

```typescript
// lib/bookmarks.ts

import { db } from "@/db";
import { bookmarks } from "@/db/schema";
import { eq, desc, and } from "drizzle-orm";

export async function getBookmarks(clerkId: string) {
  return db
    .select()
    .from(bookmarks)
    .where(eq(bookmarks.clerkId, clerkId))
    .orderBy(desc(bookmarks.createdAt));
}

export async function createBookmark(data: {
  clerkId: string;
  title: string;
  url: string;
  description?: string;
}) {
  const [bookmark] = await db
    .insert(bookmarks)
    .values(data)
    .returning();
  return bookmark;
}

export async function deleteBookmark(id: string, clerkId: string) {
  const [deleted] = await db
    .delete(bookmarks)
    .where(and(eq(bookmarks.id, id), eq(bookmarks.clerkId, clerkId)))
    .returning();
  return deleted;
}
```

Notice the `deleteBookmark` function checks both the bookmark `id` and the `clerkId`. This ensures a user can only delete their own bookmarks -- a simple but important security pattern.

### Create the API route

Create `app/api/bookmarks/route.ts`:

```typescript
// app/api/bookmarks/route.ts

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getBookmarks, createBookmark, deleteBookmark } from "@/lib/bookmarks";

/**
 * GET /api/bookmarks - Get the current user's bookmarks
 */
export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const userBookmarks = await getBookmarks(userId);
    return NextResponse.json({ bookmarks: userBookmarks });
  } catch (error) {
    console.error("Failed to fetch bookmarks:", error);
    return NextResponse.json(
      { error: "Failed to fetch bookmarks" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/bookmarks - Create a new bookmark
 */
export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { title, url, description } = body;

    if (!title || !url) {
      return NextResponse.json(
        { error: "Title and URL are required" },
        { status: 400 }
      );
    }

    const bookmark = await createBookmark({
      clerkId: userId,
      title,
      url,
      description,
    });

    return NextResponse.json({ bookmark }, { status: 201 });
  } catch (error) {
    console.error("Failed to create bookmark:", error);
    return NextResponse.json(
      { error: "Failed to create bookmark" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/bookmarks - Delete a bookmark by ID
 */
export async function DELETE(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Bookmark ID is required" },
        { status: 400 }
      );
    }

    const deleted = await deleteBookmark(id, userId);

    if (!deleted) {
      return NextResponse.json(
        { error: "Bookmark not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete bookmark:", error);
    return NextResponse.json(
      { error: "Failed to delete bookmark" },
      { status: 500 }
    );
  }
}
```

This follows the exact same pattern as the existing `app/api/notifications/route.ts`:

1. Call `await auth()` to get the current user
2. Return `401` if not authenticated
3. Do the database work inside a try/catch
4. Return structured JSON responses

You do not need to set up any middleware -- ShipDeck's `middleware.ts` already protects all `/dashboard` routes and lets API routes handle their own auth.

---

## Step 3: Build the UI

Now for the fun part. You will create a dashboard page where users can add and manage their bookmarks.

### Create the bookmarks page

Create `app/(dashboard)/bookmarks/page.tsx`:

```typescript
// app/(dashboard)/bookmarks/page.tsx

"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ExternalLink, Trash2, Plus, Loader2, Bookmark } from "lucide-react";

interface BookmarkItem {
  id: string;
  title: string;
  url: string;
  description: string | null;
  createdAt: string;
}

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");

  // Fetch bookmarks on mount
  useEffect(() => {
    fetchBookmarks();
  }, []);

  async function fetchBookmarks() {
    try {
      const res = await fetch("/api/bookmarks");
      const data = await res.json();
      setBookmarks(data.bookmarks || []);
    } catch (error) {
      console.error("Failed to load bookmarks:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;

    setSaving(true);
    try {
      const res = await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, url, description }),
      });

      if (res.ok) {
        const data = await res.json();
        setBookmarks((prev) => [data.bookmark, ...prev]);
        setTitle("");
        setUrl("");
        setDescription("");
      }
    } catch (error) {
      console.error("Failed to save bookmark:", error);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      const res = await fetch(`/api/bookmarks?id=${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setBookmarks((prev) => prev.filter((b) => b.id !== id));
      }
    } catch (error) {
      console.error("Failed to delete bookmark:", error);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Bookmarks</h1>
        <p className="text-muted-foreground">
          Save and organize your favorite links.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Left column: Add bookmark form */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Add Bookmark</CardTitle>
              <CardDescription>Save a new link to your collection.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    placeholder="My favorite site"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="url">URL</Label>
                  <Input
                    id="url"
                    type="url"
                    placeholder="https://example.com"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description (optional)</Label>
                  <Textarea
                    id="description"
                    placeholder="A short note about this link..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                  />
                </div>
                <Button type="submit" className="w-full" disabled={saving}>
                  {saving ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Bookmark
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Right column: Bookmark list */}
        <div className="md:col-span-2">
          {loading ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Loader2 className="w-8 h-8 animate-spin mx-auto text-muted-foreground" />
                <p className="mt-4 text-sm text-muted-foreground">Loading bookmarks...</p>
              </CardContent>
            </Card>
          ) : bookmarks.length === 0 ? (
            <Card className="border-dashed border-2">
              <CardContent className="p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Bookmark className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No bookmarks yet</h3>
                <p className="text-sm text-muted-foreground">
                  Add your first bookmark using the form.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {bookmarks.map((bookmark) => (
                <Card key={bookmark.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-medium text-sm truncate">
                          {bookmark.title}
                        </h3>
                        <a
                          href={bookmark.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-primary hover:underline flex items-center gap-1 mt-1"
                        >
                          {bookmark.url}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        {bookmark.description && (
                          <p className="text-xs text-muted-foreground mt-2">
                            {bookmark.description}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground mt-2">
                          {new Date(bookmark.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(bookmark.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
```

This page uses components that are already installed in ShipDeck: `Card`, `Button`, `Input`, `Label`, and `Textarea` from shadcn/ui, and icons from `lucide-react`.

A few things to notice:

- **`"use client"`** at the top -- This page uses `useState` and `useEffect`, so it needs to be a client component.
- **Optimistic updates** -- When you add a bookmark, it appears in the list immediately without refetching. Same for deletes.
- **Empty state** -- The dashed-border card with an icon follows the same pattern as the main dashboard page.
- **Responsive layout** -- The form takes one column on desktop, the list takes two. On mobile, they stack.

### Add navigation (optional)

If you want to add a link to the bookmarks page in your dashboard sidebar or navigation, look at how existing links work in `app/(dashboard)/layout.tsx` and add a new entry pointing to `/bookmarks`.

---

## Step 4: Wire It Together

At this point, all the pieces are in place. Let's verify everything works.

### Start your dev server (if it is not already running)

```bash
bun run dev
```

### Test the full flow

1. Open [http://localhost:3000/bookmarks](http://localhost:3000/bookmarks)
2. You should be redirected to sign in if you are not authenticated (Clerk middleware handles this automatically for all routes under `(dashboard)`)
3. After signing in, you will see the bookmarks page with the empty state
4. Fill in the form and click **Add Bookmark**
5. Your bookmark should appear in the list immediately
6. Click the trash icon to delete it
7. Refresh the page -- your bookmarks persist because they are stored in the database

### Test the API directly

You can also test the API endpoints with curl or any HTTP client:

```bash
# This will return 401 since there is no auth cookie
curl http://localhost:3000/api/bookmarks
```

```json
{"error":"Unauthorized"}
```

This confirms the auth protection is working. The API only responds to requests from authenticated users in the browser.

---

## Step 5: Track with PostHog

ShipDeck already has PostHog wired up with automatic pageview tracking. But for your new feature, you probably want to track specific actions -- like when a user creates or deletes a bookmark.

### Add event tracking to your page

Update the `handleSubmit` and `handleDelete` functions in your bookmarks page to capture PostHog events. First, import the PostHog hook:

```typescript
// Add this import at the top of app/(dashboard)/bookmarks/page.tsx
import { usePostHog } from "posthog-js/react";
```

Then initialize it inside your component:

```typescript
export default function BookmarksPage() {
  const posthog = usePostHog();
  // ... rest of your state declarations
```

Now add tracking calls inside your existing functions. In `handleSubmit`, after a successful save:

```typescript
async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  if (!title.trim() || !url.trim()) return;

  setSaving(true);
  try {
    const res = await fetch("/api/bookmarks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, url, description }),
    });

    if (res.ok) {
      const data = await res.json();
      setBookmarks((prev) => [data.bookmark, ...prev]);
      setTitle("");
      setUrl("");
      setDescription("");

      // Track the event
      posthog.capture("bookmark_created", {
        has_description: !!description,
      });
    }
  } catch (error) {
    console.error("Failed to save bookmark:", error);
  } finally {
    setSaving(false);
  }
}
```

And in `handleDelete`, after a successful deletion:

```typescript
async function handleDelete(id: string) {
  try {
    const res = await fetch(`/api/bookmarks?id=${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setBookmarks((prev) => prev.filter((b) => b.id !== id));

      // Track the event
      posthog.capture("bookmark_deleted");
    }
  } catch (error) {
    console.error("Failed to delete bookmark:", error);
  }
}
```

### What you can do with these events

After adding a few bookmarks, go to your PostHog dashboard and you will see:

- **`bookmark_created`** events with the `has_description` property, so you can see how many users bother writing descriptions
- **`bookmark_deleted`** events, so you can monitor if users are churning out of the feature
- Automatic **pageview** events for `/bookmarks` (PostHog's provider handles this)

You can build funnels (how many users who visit the page actually create a bookmark), cohorts (power users who create 10+ bookmarks), and more -- all from these simple event calls.

---

## Recap

You just built a complete feature on ShipDeck. Here is what you touched:

| Layer | File | What you did |
|-------|------|-------------|
| **Database schema** | `db/schema/bookmarks.ts` | Defined the `bookmarks` table with Drizzle ORM |
| **Schema index** | `db/schema/index.ts` | Exported the new schema |
| **Data access** | `lib/bookmarks.ts` | Created helper functions for CRUD operations |
| **API route** | `app/api/bookmarks/route.ts` | Built GET, POST, and DELETE endpoints with Clerk auth |
| **UI page** | `app/(dashboard)/bookmarks/page.tsx` | Built a form and list with shadcn/ui components |
| **Analytics** | PostHog `capture()` calls | Tracked `bookmark_created` and `bookmark_deleted` events |

This is the pattern for every feature you will build on ShipDeck:

1. **Schema** -- Define your data in `db/schema/`
2. **Library** -- Write data access functions in `lib/`
3. **API** -- Create authenticated endpoints in `app/api/`
4. **UI** -- Build pages in `app/(dashboard)/` using shadcn/ui
5. **Analytics** -- Track meaningful events with PostHog

---

## Where to Go Next

Now that you understand the pattern, here are some ideas:

- **[Architecture](./ARCHITECTURE.md)** -- Deep dive into how the codebase is structured
- **[Codebase](./CODEBASE.md)** -- Quick-reference patterns for auth, database, payments, and more
- **[Stripe](./STRIPE.md)** -- Learn how payments and webhooks work
- **[Neon](./NEON.md)** -- Advanced database patterns and migrations
- **[PostHog](./POSTHOG.md)** -- Feature flags, A/B tests, and advanced analytics
- **[Resend](./RESEND.md)** -- Send emails when bookmarks are shared or exported

The best way to learn ShipDeck is to keep building. Pick a feature your SaaS needs and follow the same five-step pattern.
