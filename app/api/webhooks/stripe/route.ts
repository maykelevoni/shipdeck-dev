import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { headers } from "next/headers";
import { clerkClient } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users } from "@/db/schema/users";
import { purchases } from "@/db/schema/purchases";
import { subscriptions } from "@/db/schema/subscriptions";
import { eq } from "drizzle-orm";
import { sendPurchaseReceipt, sendPurchaseWelcomeEmail } from "@/lib/emails";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-01-27.acacia",
} as unknown as Stripe.StripeConfig);

// The Stripe API still sends these fields but the SDK types removed them
interface SubscriptionWithPeriod extends Stripe.Subscription {
  current_period_start: number;
  current_period_end: number;
}

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    const headersList = await headers();
    const signature = headersList.get("stripe-signature");

    if (!webhookSecret || webhookSecret === "whsec_" || webhookSecret.startsWith("whsec_") && webhookSecret.length <= 10) {
      console.error("STRIPE_WEBHOOK_SECRET not properly configured");
      return NextResponse.json({ error: "Webhook not configured" }, { status: 500 });
    }

    if (!signature) {
      console.error("Missing stripe-signature header");
      return NextResponse.json({ error: "Missing signature" }, { status: 401 });
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error("Webhook signature verification failed:", err);
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const email = session.customer_details?.email;
        const customerName = session.customer_details?.name;
        const amountTotal = session.amount_total || 0;
        const currency = session.currency?.toUpperCase() || "USD";
        const stripeCustomerId = session.customer as string;
        const paymentIntentId = session.payment_intent as string;

        console.log("Checkout completed for email:", email);

        if (!email || !session.id) {
          console.error("Missing email or session ID");
          break;
        }

        // Find or create Clerk user
        let clerkId: string | null = null;
        try {
          const client = await clerkClient();
          const existingUsers = await client.users.getUserList({
            emailAddress: [email],
          });

          if (existingUsers.data.length > 0) {
            clerkId = existingUsers.data[0].id;
            console.log("Found existing Clerk user:", clerkId);
          } else {
            const newUser = await client.users.createUser({
              emailAddress: [email],
              firstName: customerName?.split(" ")[0] || undefined,
              lastName: customerName?.split(" ").slice(1).join(" ") || undefined,
              skipPasswordRequirement: true,
            });
            clerkId = newUser.id;
            console.log("Created new Clerk user:", clerkId);

            // Insert user in DB (Clerk webhook may also do this, so use upsert)
            await db.insert(users).values({
              clerkId,
              email,
              name: customerName || null,
            }).onConflictDoNothing({ target: users.clerkId });

            // Send welcome email with sign-in link
            sendPurchaseWelcomeEmail(email, customerName);
          }
        } catch (clerkError) {
          console.error("Failed to find/create Clerk user:", clerkError);
        }

        // Record purchase
        if (clerkId) {
          try {
            await db.insert(purchases).values({
              clerkId,
              stripeCustomerId,
              stripeSessionId: session.id,
              stripePaymentIntentId: paymentIntentId,
              amount: amountTotal,
              currency: currency.toLowerCase(),
              status: "completed",
              productName: "ShipDeck License",
            });
            console.log("Purchase saved to database");
          } catch (dbError) {
            console.error("Failed to save purchase:", dbError);
          }
        }

        // Send receipt email
        sendPurchaseReceipt(email, customerName, amountTotal, "ShipDeck License");

        break;
      }

      case "customer.subscription.created": {
        const sub = event.data.object as SubscriptionWithPeriod;
        const userId = sub.metadata?.userId;
        const stripeCustomerId = sub.customer as string;

        console.log("Subscription created:", sub.id);

        if (userId) {
          try {
            await db.insert(subscriptions).values({
              clerkId: userId,
              stripeCustomerId,
              stripeSubscriptionId: sub.id,
              stripePriceId: sub.items.data[0]?.price?.id || null,
              status: sub.status,
              currentPeriodStart: new Date(sub.current_period_start * 1000),
              currentPeriodEnd: new Date(sub.current_period_end * 1000),
              cancelAtPeriodEnd: sub.cancel_at_period_end,
            });
            console.log("Subscription saved to database");
          } catch (dbError) {
            console.error("Failed to save subscription:", dbError);
          }
        }
        break;
      }

      case "customer.subscription.updated": {
        const sub = event.data.object as SubscriptionWithPeriod;
        console.log("Subscription updated:", sub.id, "status:", sub.status);

        try {
          await db
            .update(subscriptions)
            .set({
              status: sub.status,
              stripePriceId: sub.items.data[0]?.price?.id || null,
              currentPeriodStart: new Date(sub.current_period_start * 1000),
              currentPeriodEnd: new Date(sub.current_period_end * 1000),
              cancelAtPeriodEnd: sub.cancel_at_period_end,
              updatedAt: new Date(),
            })
            .where(eq(subscriptions.stripeSubscriptionId, sub.id));
          console.log("Subscription updated in database");
        } catch (dbError) {
          console.error("Failed to update subscription:", dbError);
        }
        break;
      }

      case "customer.subscription.deleted": {
        const sub = event.data.object as SubscriptionWithPeriod;
        console.log("Subscription deleted:", sub.id);

        try {
          await db
            .update(subscriptions)
            .set({
              status: "canceled",
              updatedAt: new Date(),
            })
            .where(eq(subscriptions.stripeSubscriptionId, sub.id));
          console.log("Subscription marked as canceled");
        } catch (dbError) {
          console.error("Failed to update subscription:", dbError);
        }
        break;
      }

      case "invoice.paid": {
        const invoice = event.data.object as Stripe.Invoice;
        console.log("Invoice paid:", invoice.id);
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        const subId = invoice.parent?.subscription_details?.subscription as string;
        console.log("Invoice payment failed for subscription:", subId);

        if (subId) {
          try {
            await db
              .update(subscriptions)
              .set({
                status: "past_due",
                updatedAt: new Date(),
              })
              .where(eq(subscriptions.stripeSubscriptionId, subId));
          } catch (dbError) {
            console.error("Failed to update subscription status:", dbError);
          }
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
