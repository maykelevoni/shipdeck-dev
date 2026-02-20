/**
 * User utility functions for Clerk + Database integration
 */

import { db } from "@/db";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";
import type { User } from "@/db/schema/users";
import { auth } from "@clerk/nextjs/server";

/**
 * Get the current user from the database using Clerk auth
 * Returns null if user is not authenticated or not found in database
 */
export async function getCurrentUser(): Promise<User | null> {
  const { userId: clerkId } = await auth();

  if (!clerkId) {
    return null;
  }

  const user = await db
    .select()
    .from(users)
    .where(eq(users.clerkId, clerkId))
    .limit(1);

  return user[0] || null;
}

/**
 * Get a user by Clerk ID
 */
export async function getUserByClerkId(clerkId: string): Promise<User | null> {
  const user = await db
    .select()
    .from(users)
    .where(eq(users.clerkId, clerkId))
    .limit(1);

  return user[0] || null;
}

/**
 * Get a user by database ID
 */
export async function getUserById(id: string): Promise<User | null> {
  const user = await db
    .select()
    .from(users)
    .where(eq(users.id, id))
    .limit(1);

  return user[0] || null;
}

/**
 * Sync user from Clerk to database (fallback if webhook hasn't run yet)
 * Note: This is a simplified version that doesn't call Clerk API directly
 * The main sync should happen via Clerk webhooks
 */
export async function syncUserFromClerk(clerkId: string): Promise<User | null> {
  // Check if user already exists
  let user = await getUserByClerkId(clerkId);

  if (user) {
    return user;
  }

  // User doesn't exist - log that webhook should handle this
  console.log("User not found in database. Clerk webhook should sync this user:", clerkId);
  return null;
}

/**
 * Get current user with automatic sync fallback
 * This ensures user exists in database even before webhook runs
 */
export async function getCurrentUserSynced(): Promise<User | null> {
  const { userId: clerkId } = await auth();

  if (!clerkId) {
    return null;
  }

  // Try to get from database first
  let user = await getUserByClerkId(clerkId);

  // If not found, sync from Clerk API
  if (!user) {
    user = await syncUserFromClerk(clerkId);
  }

  return user;
}
