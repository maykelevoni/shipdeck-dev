import { db } from "@/db";
import { subscriptions } from "@/db/schema/subscriptions";
import { eq, and } from "drizzle-orm";
import type { Subscription } from "@/db/schema/subscriptions";

/**
 * Get the active subscription for a user
 */
export async function getActiveSubscription(clerkId: string): Promise<Subscription | null> {
  const result = await db
    .select()
    .from(subscriptions)
    .where(
      and(
        eq(subscriptions.clerkId, clerkId),
        eq(subscriptions.status, "active")
      )
    )
    .limit(1);

  return result[0] || null;
}

/**
 * Check if a user has an active subscription
 */
export async function hasActiveSubscription(clerkId: string): Promise<boolean> {
  const sub = await getActiveSubscription(clerkId);
  return sub !== null;
}

/**
 * Get subscription by Stripe subscription ID
 */
export async function getSubscriptionByStripeId(stripeSubscriptionId: string): Promise<Subscription | null> {
  const result = await db
    .select()
    .from(subscriptions)
    .where(eq(subscriptions.stripeSubscriptionId, stripeSubscriptionId))
    .limit(1);

  return result[0] || null;
}
