/**
 * Purchase utility functions
 */

import { db } from "@/db";
import { purchases } from "@/db/schema/purchases";
import { eq, and, desc } from "drizzle-orm";

export type PurchaseStatus = "pending" | "completed" | "failed" | "refunded";

/**
 * Check if a user has an active/paid purchase
 */
export async function hasActivePurchase(clerkId: string): Promise<boolean> {
  const purchase = await db
    .select()
    .from(purchases)
    .where(
      and(
        eq(purchases.clerkId, clerkId),
        eq(purchases.status, "completed")
      )
    )
    .limit(1);

  return purchase.length > 0;
}

/**
 * Get all purchases for a user
 */
export async function getUserPurchases(clerkId: string) {
  return await db
    .select()
    .from(purchases)
    .where(eq(purchases.clerkId, clerkId))
    .orderBy(desc(purchases.createdAt));
}

/**
 * Get the most recent purchase for a user
 */
export async function getLatestPurchase(clerkId: string) {
  const result = await db
    .select()
    .from(purchases)
    .where(eq(purchases.clerkId, clerkId))
    .orderBy(desc(purchases.createdAt))
    .limit(1);

  return result[0] || null;
}
