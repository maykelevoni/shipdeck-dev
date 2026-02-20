/**
 * Authentication and authorization utilities
 */

import { db } from "@/db";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

export type Role = "user" | "admin";

/**
 * Check if a specific user (by clerkId) has admin role
 * This is used in middleware where we already have the userId
 */
export async function isAdminByClerkId(clerkId: string): Promise<boolean> {
  const user = await db
    .select({ role: users.role })
    .from(users)
    .where(eq(users.clerkId, clerkId))
    .limit(1);

  return user[0]?.role === "admin";
}

/**
 * Get the current user's role from the database
 * For use in server components and API routes
 */
export async function getCurrentUserRole(): Promise<Role | null> {
  const { userId } = await auth();
  if (!userId) return null;

  const user = await db
    .select({ role: users.role })
    .from(users)
    .where(eq(users.clerkId, userId))
    .limit(1);

  return (user[0]?.role as Role) || "user";
}

/**
 * Check if the current user is an admin
 */
export async function isAdmin(): Promise<boolean> {
  const role = await getCurrentUserRole();
  return role === "admin";
}

/**
 * Get the current user from database with full info
 */
export async function getCurrentDbUser() {
  const { userId } = await auth();
  if (!userId) return null;

  const user = await db
    .select()
    .from(users)
    .where(eq(users.clerkId, userId))
    .limit(1);

  return user[0] || null;
}
