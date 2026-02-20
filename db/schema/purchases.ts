import { pgTable, text, timestamp, uuid, integer, index } from "drizzle-orm/pg-core";
import { users } from "./users";

export const purchases = pgTable("purchases", {
  id: uuid("id").primaryKey().defaultRandom(),
  clerkId: text("clerk_id")
    .notNull()
    .references(() => users.clerkId, { onDelete: "cascade" }),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSessionId: text("stripe_session_id").notNull().unique(),
  stripePaymentIntentId: text("stripe_payment_intent_id"),
  amount: integer("amount").notNull(), // Stored in cents (e.g., $49.99 = 4999)
  currency: text("currency").notNull().default("usd"),
  status: text("status").notNull(), // pending, completed, failed, refunded
  productName: text("product_name"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  clerkIdIdx: index("purchases_clerk_id_idx").on(table.clerkId),
  stripeSessionIdIdx: index("purchases_stripe_session_id_idx").on(table.stripeSessionId),
  statusIdx: index("purchases_status_idx").on(table.status),
}));

export type Purchase = typeof purchases.$inferSelect;
export type NewPurchase = typeof purchases.$inferInsert;
