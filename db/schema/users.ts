import { pgTable, text, timestamp, uuid, jsonb } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  clerkId: text("clerk_id").notNull().unique(),
  email: text("email").notNull(),
  name: text("name"),
  role: text("role").notNull().default("user"), // "user" | "admin"
  avatarUrl: text("avatar_url"),
  bio: text("bio"),
  preferences: jsonb("preferences").$type<UserPreferences>().default({}),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export interface UserPreferences {
  emailNotifications?: boolean;
  productUpdates?: boolean;
  marketingEmails?: boolean;
}

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
