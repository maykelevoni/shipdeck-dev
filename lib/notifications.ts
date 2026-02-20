/**
 * Notification utilities
 */

import { db } from "@/db";
import { notifications } from "@/db/schema/notifications";
import { eq, desc, and } from "drizzle-orm";

export type NotificationType = "info" | "success" | "warning" | "error";

/**
 * Create a notification for a user
 */
export async function createNotification(params: {
  clerkId: string;
  title: string;
  message: string;
  type: NotificationType;
  actionUrl?: string;
}) {
  const [notification] = await db
    .insert(notifications)
    .values({
      clerkId: params.clerkId,
      title: params.title,
      message: params.message,
      type: params.type,
      actionUrl: params.actionUrl,
    })
    .returning();

  return notification;
}

/**
 * Get unread notification count for a user
 */
export async function getUnreadCount(clerkId: string): Promise<number> {
  const result = await db
    .select({ count: notifications.id })
    .from(notifications)
    .where(and(eq(notifications.clerkId, clerkId), eq(notifications.read, false)));

  return result.length;
}

/**
 * Get notifications for a user
 */
export async function getNotifications(clerkId: string, limit = 10) {
  return db
    .select()
    .from(notifications)
    .where(eq(notifications.clerkId, clerkId))
    .orderBy(desc(notifications.createdAt))
    .limit(limit);
}

/**
 * Mark notification as read
 * SECURITY: Requires clerkId to verify ownership - prevents users from modifying others' notifications
 */
export async function markAsRead(notificationId: string, clerkId: string) {
  // First verify ownership before updating
  const notification = await db
    .select({ clerkId: notifications.clerkId })
    .from(notifications)
    .where(eq(notifications.id, notificationId))
    .limit(1);

  if (!notification[0]) {
    throw new Error("Notification not found");
  }

  // Verify ownership - user can only mark their own notifications as read
  if (notification[0].clerkId !== clerkId) {
    throw new Error("Forbidden: You can only mark your own notifications as read");
  }

  await db
    .update(notifications)
    .set({ read: true })
    .where(eq(notifications.id, notificationId));
}

/**
 * Mark all notifications as read for a user
 */
export async function markAllAsRead(clerkId: string) {
  await db
    .update(notifications)
    .set({ read: true })
    .where(and(eq(notifications.clerkId, clerkId), eq(notifications.read, false)));
}

/**
 * Delete a notification
 * SECURITY: Requires clerkId to verify ownership - prevents users from deleting others' notifications
 */
export async function deleteNotification(notificationId: string, clerkId: string) {
  // First verify ownership before deleting
  const notification = await db
    .select({ clerkId: notifications.clerkId })
    .from(notifications)
    .where(eq(notifications.id, notificationId))
    .limit(1);

  if (!notification[0]) {
    throw new Error("Notification not found");
  }

  // Verify ownership - user can only delete their own notifications
  if (notification[0].clerkId !== clerkId) {
    throw new Error("Forbidden: You can only delete your own notifications");
  }

  await db.delete(notifications).where(eq(notifications.id, notificationId));
}
