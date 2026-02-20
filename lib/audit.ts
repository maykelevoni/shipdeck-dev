/**
 * Audit logging utilities
 * Tracks admin and important user actions for security and compliance
 */

import { db } from "@/db";
import { auditLogs } from "@/db/schema/audit-logs";
import { headers } from "next/headers";

/**
 * Create an audit log entry
 */
export async function createAuditLog(params: {
  adminClerkId: string;
  action: string;
  entityType: string;
  entityId?: string;
  changes?: Record<string, unknown>;
}) {
  try {
    // Get IP and user agent from request headers
    const headersList = await headers();
    const ipAddress = headersList.get("x-forwarded-for")?.split(",")[0] ||
                     headersList.get("x-real-ip") ||
                     undefined;
    const userAgent = headersList.get("user-agent") || undefined;

    await db.insert(auditLogs).values({
      adminClerkId: params.adminClerkId,
      action: params.action,
      entityType: params.entityType,
      entityId: params.entityId,
      changes: params.changes,
      ipAddress,
      userAgent,
    });
  } catch (error) {
    // Don't throw - audit logging failures shouldn't break the app
    console.error("Failed to create audit log:", error);
  }
}

/**
 * Common audit action types
 */
export const AuditActions = {
  // User actions
  USER_CREATED: "user.created",
  USER_UPDATED: "user.updated",
  USER_DELETED: "user.deleted",
  ROLE_CHANGED: "role.changed",

  // Purchase actions
  PURCHASE_CREATED: "purchase.created",
  PURCHASE_COMPLETED: "purchase.completed",
  PURCHASE_REFUNDED: "purchase.refunded",

  // Notification actions
  NOTIFICATION_SENT: "notification.sent",
  NOTIFICATION_BROADCAST: "notification.broadcast",

  // System actions
  ADMIN_PROMOTED: "admin.promoted",
  SETTINGS_UPDATED: "settings.updated",
  EXPORT_TRIGGERED: "export.triggered",
} as const;

/**
 * Common entity types
 */
export const EntityTypes = {
  USER: "user",
  PURCHASE: "purchase",
  NOTIFICATION: "notification",
  SETTINGS: "settings",
  SYSTEM: "system",
} as const;
