---
name: neon
description: Implement Neon PostgreSQL database with Drizzle ORM. Use for database setup, schema definitions, migrations, queries, and connection pooling for Next.js serverless apps.
allowed-tools: Read, Glob, Grep, Write, Edit, Bash, WebSearch
---

# Neon + Drizzle ORM (Next.js 15+)

**This boilerplate already has Neon + Drizzle integrated.**

**Current implementation:**
- `db/index.ts` - Database connection singleton
- `db/schema/users.ts` - User table schema
- `drizzle.config.ts` - Drizzle ORM configuration
- `db/migrations/` - SQL migrations

---

## Task Tracking

When implementing Neon + Drizzle, track these tasks in `tasks.md`:

1. Install dependencies (`drizzle-orm`, `@neondatabase/serverless`, `drizzle-kit`)
2. Add `DATABASE_URL` to `.env.local`
3. Create `drizzle.config.ts`
4. Create schema files in `db/schema/`
5. Create database client (`db/index.ts`)
6. Create migrations folder
7. Add npm scripts (`db:push`, `db:studio`, `db:migrate`)
8. Run initial migration
9. Test database connection
10. Move to `[~] TESTING` and verify

---

## Quick Setup

### Installation

```bash
bun add drizzle-orm @neondatabase/serverless
bun add -d drizzle-kit
```

### Environment Variables

```bash
# .env.local
DATABASE_URL=postgresql://user:pass@ep-xxx.us-east-2.aws.neon.tech/dbname?sslmode=require
```

### Database Client

Create `db/index.ts`:

```typescript
import { neon, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

neonConfig.fetchConnectionCache = true;

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL must be set');
}

const sql = neon(process.env.DATABASE_URL);

export const db = drizzle(sql, { logger: true });
```

---

## Common Query Patterns

### Insert

```typescript
import { db } from "@/db";
import { users } from "@/db/schema/users";

await db.insert(users).values({
  clerkId: userId,
  email: "user@example.com",
  name: "John Doe",
});
```

### Select (One)

```typescript
import { eq } from "drizzle-orm";

const user = await db.select().from(users).where(eq(users.clerkId, userId)).limit(1);
```

### Update

```typescript
await db.update(users)
  .set({ name: "Jane Doe" })
  .where(eq(users.clerkId, userId));
```

---

## Testing Checklist

Before marking as `[x] READY`, verify:

- [ ] Can connect to Neon database
- [ ] Schema pushes successfully
- [ ] Can insert records
- [ ] Can query records
- [ ] Can update records
- [ ] Drizzle Studio opens correctly
- [ ] Migrations generate correctly
