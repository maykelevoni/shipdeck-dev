# Database

Neon gives you a serverless PostgreSQL database, and Drizzle ORM lets you query it with full TypeScript type safety -- no raw SQL strings, no guessing column names.

> If you followed the Getting Started guide, basic setup is already done. Your `DATABASE_URL` is in `.env.local` and the schema has been pushed.

---

## Common Tasks

### View Your Data (Drizzle Studio)

Drizzle Studio is a browser-based GUI for browsing and editing your database.

```bash
bun run db:studio
```

Open [http://localhost:4983](http://localhost:4983) in your browser. You can view rows, edit data, and run queries.

### Add a New Table

1. Create a new schema file in `db/schema/`.

```typescript
// db/schema/projects.ts
import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { users } from "./users";

export const projects = pgTable("projects", {
  id: uuid("id").primaryKey().defaultRandom(),
  clerkId: text("clerk_id")
    .notNull()
    .references(() => users.clerkId, { onDelete: "cascade" }),
  name: text("name").notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;
```

2. Export it from the schema index file.

```typescript
// db/schema/index.ts
export * from "./users";
export * from "./purchases";
export * from "./subscriptions";
export * from "./notifications";
export * from "./audit-logs";
export * from "./projects";  // Add your new table
```

3. Push the schema to your database.

```bash
bun run db:push
```

That is it. Your table is live and ready to query.

### Add a Column to an Existing Table

Edit the schema file directly and push.

```typescript
// db/schema/users.ts
export const users = pgTable("users", {
  // ... existing columns
  bio: text("bio"),
  website: text("website"),  // Add your new column
});
```

```bash
bun run db:push
```

Drizzle will detect the difference and add the column. Existing data is preserved.

### Query Data

All queries use the `db` object from `@/db` and your schema definitions. Here are the patterns you will use most.

**Select (find rows)**

```typescript
// app/api/projects/route.ts
import { db } from "@/db";
import { projects } from "@/db/schema/projects";
import { eq } from "drizzle-orm";

// Get all projects for a user
const userProjects = await db
  .select()
  .from(projects)
  .where(eq(projects.clerkId, userId));

// Get a single project by ID
const project = await db
  .select()
  .from(projects)
  .where(eq(projects.id, projectId))
  .limit(1);

// project is an array -- grab the first result
const singleProject = project[0] || null;
```

**Insert (create rows)**

```typescript
// app/api/projects/route.ts
await db.insert(projects).values({
  clerkId: userId,
  name: "My New Project",
  description: "A great project",
});

// Insert and return the created row
const [created] = await db
  .insert(projects)
  .values({
    clerkId: userId,
    name: "My New Project",
  })
  .returning();
```

**Update (modify rows)**

```typescript
// app/api/projects/[id]/route.ts
await db
  .update(projects)
  .set({
    name: "Updated Name",
    updatedAt: new Date(),
  })
  .where(eq(projects.id, projectId));
```

**Delete (remove rows)**

```typescript
// app/api/projects/[id]/route.ts
await db
  .delete(projects)
  .where(eq(projects.id, projectId));
```

### Use Relations (Join Tables)

You can join tables to get related data in a single query.

```typescript
// app/api/users/[id]/purchases/route.ts
import { db } from "@/db";
import { users } from "@/db/schema/users";
import { purchases } from "@/db/schema/purchases";
import { eq } from "drizzle-orm";

// Get a user with their purchases
const result = await db
  .select()
  .from(users)
  .leftJoin(purchases, eq(users.clerkId, purchases.clerkId))
  .where(eq(users.clerkId, userId));
```

---

## Schema Reference

These are the tables already in your database.

### users

Synced from Clerk. This is your source of truth for user profiles.

| Column | Type | Notes |
|--------|------|-------|
| `id` | uuid | Auto-generated primary key |
| `clerkId` | text | Clerk user ID (unique) |
| `email` | text | User's email |
| `name` | text | Display name |
| `role` | text | `"user"` or `"admin"` (default: `"user"`) |
| `avatarUrl` | text | Profile picture URL |
| `bio` | text | User bio |
| `preferences` | jsonb | Email notification settings |
| `createdAt` | timestamp | When the user was created |
| `updatedAt` | timestamp | Last update |

### purchases

One-time payment records from Stripe.

| Column | Type | Notes |
|--------|------|-------|
| `id` | uuid | Auto-generated primary key |
| `clerkId` | text | Foreign key to `users.clerkId` |
| `stripeCustomerId` | text | Stripe customer ID |
| `stripeSessionId` | text | Checkout session ID (unique) |
| `stripePaymentIntentId` | text | Payment intent ID |
| `amount` | integer | Amount in cents (e.g., 9900 = $99.00) |
| `currency` | text | Currency code (default: `"usd"`) |
| `status` | text | `"pending"`, `"completed"`, `"failed"`, or `"refunded"` |
| `productName` | text | What they bought |
| `createdAt` | timestamp | When the purchase was made |
| `updatedAt` | timestamp | Last status change |

### subscriptions

Recurring subscription records from Stripe.

| Column | Type | Notes |
|--------|------|-------|
| `id` | uuid | Auto-generated primary key |
| `clerkId` | text | Foreign key to `users.clerkId` |
| `stripeCustomerId` | text | Stripe customer ID |
| `stripeSubscriptionId` | text | Stripe subscription ID (unique) |
| `stripePriceId` | text | Which price/plan they are on |
| `status` | text | `"active"`, `"canceled"`, `"past_due"`, `"trialing"`, `"incomplete"` |
| `currentPeriodStart` | timestamp | Current billing period start |
| `currentPeriodEnd` | timestamp | Current billing period end |
| `cancelAtPeriodEnd` | boolean | Whether cancellation is scheduled |
| `createdAt` | timestamp | When the subscription started |
| `updatedAt` | timestamp | Last update |

### notifications

In-app notifications for users.

| Column | Type | Notes |
|--------|------|-------|
| `id` | uuid | Auto-generated primary key |
| `clerkId` | text | Foreign key to `users.clerkId` |
| `title` | text | Notification title |
| `message` | text | Notification body |
| `type` | text | `"info"`, `"success"`, `"warning"`, or `"error"` |
| `read` | boolean | Whether the user has seen it (default: `false`) |
| `actionUrl` | text | Optional link to a relevant page |
| `createdAt` | timestamp | When the notification was created |

### audit_logs

Tracks admin actions for security and compliance.

| Column | Type | Notes |
|--------|------|-------|
| `id` | uuid | Auto-generated primary key |
| `adminClerkId` | text | Who performed the action |
| `action` | text | What happened (e.g., `"role.changed"`) |
| `entityType` | text | What was affected (e.g., `"user"`) |
| `entityId` | text | ID of the affected record |
| `changes` | jsonb | Before/after values |
| `ipAddress` | text | Requester IP |
| `userAgent` | text | Requester browser/client |
| `createdAt` | timestamp | When the action occurred |

---

## Database Commands

| Command | What it does |
|---------|-------------|
| `bun run db:push` | Push your schema changes to the database |
| `bun run db:studio` | Open Drizzle Studio (visual database browser) |
| `bun run db:migrate` | Generate a migration file from schema changes |

For development, `db:push` is the fastest way to apply schema changes. For production deployments where you need version-controlled migrations, use `db:migrate` to generate SQL files in `db/migrations/`, review them, then apply.

---

## Troubleshooting

**"DATABASE_URL environment variable is not set"**
Make sure `DATABASE_URL` is in your `.env.local` file. The connection string should look like `postgresql://user:pass@ep-xxx.us-east-2.aws.neon.tech/dbname?sslmode=require`.

**"relation does not exist" errors**
Your tables have not been created yet. Run `bun run db:push` to create them.

**Drizzle Studio will not open**
Check that port 4983 is not in use by another process. If it is, kill that process and try again.

**Schema push says "no changes detected"**
Make sure you exported your new schema file from `db/schema/index.ts`. Drizzle only sees tables that are exported from files matching the `schema` glob in `drizzle.config.ts` (currently `./db/schema/*.ts`).

**Type errors after adding a column**
TypeScript types are generated automatically from your schema. Restart your dev server (`bun run dev`) to pick up the new types. If using `$inferSelect` or `$inferInsert`, the types update as soon as you save the schema file.

---

## Resources

- [Neon Docs](https://neon.tech/docs)
- [Drizzle ORM Docs](https://orm.drizzle.team)
- [Drizzle Column Types](https://orm.drizzle.team/docs/column-types/pg)
