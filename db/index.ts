import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";

let dbCache: ReturnType<typeof drizzle> | null = null;

function getDbUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL environment variable is not set");
  }
  return url;
}

export const db = new Proxy({} as ReturnType<typeof drizzle>, {
  get(target, prop) {
    if (!dbCache) {
      const sql = neon(getDbUrl());
      dbCache = drizzle(sql);
    }
    return dbCache[prop as keyof typeof dbCache];
  },
});
