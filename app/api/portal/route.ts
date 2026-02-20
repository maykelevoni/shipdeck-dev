import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { auth, currentUser } from "@clerk/nextjs/server";
import { getAppUrl } from "@/lib/config";
import { withRateLimit, RATE_LIMITS } from "@/lib/rate-limit";

// Stripe initialization - API version is newer than type definitions
// This will be fixed when Stripe updates their @types/stripe package
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-01-27.acacia",
} as unknown as Stripe.StripeConfig);

export async function POST(req: NextRequest) {
  // Apply rate limiting
  const rateLimitResult = await withRateLimit(req, RATE_LIMITS.portal);
  if (rateLimitResult) return rateLimitResult;

  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get user's email from Clerk
    const user = await currentUser();
    const userEmail = user?.emailAddresses[0]?.emailAddress;

    if (!userEmail) {
      return NextResponse.json(
        { error: "User has no email address" },
        { status: 400 }
      );
    }

    let customerId: string;

    // Use Stripe Search API for efficient customer lookup by metadata
    // This is much more efficient than listing all customers
    try {
      const searchResult = await stripe.customers.search({
        query: `metadata["clerkId"]:"${userId}"`,
      });

      if (searchResult.data.length > 0) {
        customerId = searchResult.data[0].id;
        console.log(`Found existing Stripe customer for user ${userId}`);
      } else {
        // Try to find by email as fallback
        const emailSearch = await stripe.customers.search({
          query: `email:"${userEmail}"`,
        });

        if (emailSearch.data.length > 0) {
          customerId = emailSearch.data[0].id;
          // Update metadata to include clerkId for future lookups
          await stripe.customers.update(customerId, {
            metadata: { clerkId: userId },
          });
          console.log(`Found Stripe customer by email, updated with clerkId ${userId}`);
        } else {
          // Create new customer only if not found
          const newCustomer = await stripe.customers.create({
            email: userEmail,
            metadata: {
              clerkId: userId,
            },
          });
          customerId = newCustomer.id;
          console.log(`Created new Stripe customer for user ${userId}`);
        }
      }
    } catch (searchError) {
      // Fallback to creating new customer if search fails
      console.error("Stripe customer search failed, creating new customer:", searchError);
      const newCustomer = await stripe.customers.create({
        email: userEmail,
        metadata: {
          clerkId: userId,
        },
      });
      customerId = newCustomer.id;
    }

    // Create Stripe Customer Portal session
    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${getAppUrl()}/settings`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe portal error:", error);
    return NextResponse.json(
      { error: "Failed to create portal session" },
      { status: 500 }
    );
  }
}
