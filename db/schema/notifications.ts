import { pgTable, text, timestamp, uuid, boolean, index } from "drizzle-orm/pg-core";
import { users } from "./users";

/**
 * Notifications table
 * Stores in-app notifications for users
 */
export const notifications = pgTable("notifications", {
  id: uuid("id").primaryKey().defaultRandom(),
  clerkId: text("clerk_id")
    .notNull()
    .references(() => users.clerkId, { onDelete: "cascade" }),
  title: text("title").notNull(),
  message: text("message").notNull(),
  type: text("type").notNull(), // "info" | "success" | "warning" | "error"
  read: boolean("read").notNull().default(false),
  actionUrl: text("action_url"), // Optional link to relevant page
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  clerkIdIdx: index("notifications_clerk_id_idx").on(table.clerkId),
  readIdx: index("notifications_read_idx").on(table.read),
  createdAtIdx: index("notifications_created_at_idx").on(table.createdAt),
}));

export type Notification = typeof notifications.$inferSelect;
export type NewNotification = typeof notifications.$inferInsert;
