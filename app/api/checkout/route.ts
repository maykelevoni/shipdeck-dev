import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getAppUrl } from "@/lib/config";
import { withRateLimit, RATE_LIMITS } from "@/lib/rate-limit";

// Stripe initialization - API version is newer than type definitions
// This will be fixed when Stripe updates their @types/stripe package
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-01-27.acacia",
} as unknown as Stripe.StripeConfig);

const appUrl = getAppUrl();

export async function POST(req: NextRequest) {
  // Apply rate limiting
  const rateLimitResult = await withRateLimit(req, RATE_LIMITS.checkout);
  if (rateLimitResult) return rateLimitResult;

  try {
    // Parse optional email from request body
    let email: string | undefined;
    try {
      const body = await req.json();
      email = body.email;
    } catch {
      // Body is optional — no email provided
    }

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      mode: "payment", // One-time payment
      payment_method_types: ["card"],
      line_items: [
        {
          price: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID!,
          quantity: 1,
        },
      ],
      ...(email && { customer_email: email }),
      success_url: `${appUrl}/sign-up?purchase=success`,
      cancel_url: `${appUrl}/?canceled=true#pricing`,
      metadata: {
        purchaseType: "boilerplate",
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
