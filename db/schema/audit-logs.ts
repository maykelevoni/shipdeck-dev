import { pgTable, text, timestamp, uuid, jsonb, index } from "drizzle-orm/pg-core";
import { users } from "./users";

/**
 * Audit Logs table
 * Tracks all admin and important user actions for security and compliance
 */
export const auditLogs = pgTable("audit_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  adminClerkId: text("admin_clerk_id")
    .notNull()
    .references(() => users.clerkId, { onDelete: "set null" }),
  action: text("action").notNull(), // "user.created" | "user.updated" | "user.deleted" | "role.changed" | "notification.sent" | etc.
  entityType: text("entity_type").notNull(), // "user" | "purchase" | "notification" | etc.
  entityId: text("entity_id"), // ID of the affected entity
  changes: jsonb("changes"), // Before/after values for critical changes
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  adminClerkIdIdx: index("audit_logs_admin_clerk_id_idx").on(table.adminClerkId),
  actionIdx: index("audit_logs_action_idx").on(table.action),
  entityTypeIdx: index("audit_logs_entity_type_idx").on(table.entityType),
  createdAtIdx: index("audit_logs_created_at_idx").on(table.createdAt),
}));

export type AuditLog = typeof auditLogs.$inferSelect;
export type NewAuditLog = typeof auditLogs.$inferInsert;
