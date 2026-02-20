import { NextRequest, NextResponse } from "next/server";
import { Webhook } from "svix";
import { headers } from "next/headers";
import { db } from "@/db";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";
import { sendWelcomeEmail } from "@/lib/emails";

interface ClerkEmailAddress {
  email_address: string;
  id: string;
  verification: { status: string } | null;
}

interface ClerkUserEventData {
  id: string;
  email_addresses: ClerkEmailAddress[];
  primary_email_address_id: string;
  first_name: string | null;
  last_name: string | null;
  image_url: string | null;
}

interface ClerkWebhookEvent {
  type: string;
  data: ClerkUserEventData;
}

const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;

export async function POST(req: NextRequest) {
  try {
    // Verify webhook secret is configured
    if (!webhookSecret || webhookSecret === "whsec_" || (webhookSecret.startsWith("whsec_") && webhookSecret.length <= 10)) {
      console.error("CLERK_WEBHOOK_SECRET not properly configured");
      return NextResponse.json({ error: "Webhook not configured" }, { status: 500 });
    }

    // Get the raw body and headers for verification
    const body = await req.text();
    const headersList = await headers();

    const svixId = headersList.get("svix-id");
    const svixTimestamp = headersList.get("svix-timestamp");
    const svixSignature = headersList.get("svix-signature");

    if (!svixId || !svixTimestamp || !svixSignature) {
      console.error("Missing svix headers");
      return NextResponse.json({ error: "Missing svix headers" }, { status: 401 });
    }

    // Verify the webhook signature using svix
    const wh = new Webhook(webhookSecret);
    let event: ClerkWebhookEvent;

    try {
      event = wh.verify(body, {
        "svix-id": svixId,
        "svix-timestamp": svixTimestamp,
        "svix-signature": svixSignature,
      }) as ClerkWebhookEvent;
    } catch (err) {
      console.error("Webhook signature verification failed:", err);
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const { type, data } = event;

    switch (type) {
      case "user.created": {
        const primaryEmail = data.email_addresses.find(
          (e) => e.id === data.primary_email_address_id
        );
        const email = primaryEmail?.email_address ?? data.email_addresses[0]?.email_address;

        if (!email) {
          console.error("No email found for user:", data.id);
          return NextResponse.json({ error: "No email found" }, { status: 400 });
        }

        const fullName = [data.first_name, data.last_name].filter(Boolean).join(" ") || null;

        try {
          await db.insert(users).values({
            clerkId: data.id,
            email,
            name: fullName,
            avatarUrl: data.image_url,
          });
          console.log("User created in database:", data.id);

          // Send welcome email (non-blocking)
          sendWelcomeEmail(email, fullName);
        } catch (dbError) {
          console.error("Failed to insert user:", dbError);
          return NextResponse.json({ error: "Database insert failed" }, { status: 500 });
        }
        break;
      }

      case "user.updated": {
        const primaryEmail = data.email_addresses.find(
          (e) => e.id === data.primary_email_address_id
        );
        const email = primaryEmail?.email_address ?? data.email_addresses[0]?.email_address;

        if (!email) {
          console.error("No email found for user:", data.id);
          return NextResponse.json({ error: "No email found" }, { status: 400 });
        }

        const fullName = [data.first_name, data.last_name].filter(Boolean).join(" ") || null;

        try {
          const result = await db
            .update(users)
            .set({
              email,
              name: fullName,
              avatarUrl: data.image_url,
              updatedAt: new Date(),
            })
            .where(eq(users.clerkId, data.id));

          console.log("User updated in database:", data.id, result);
        } catch (dbError) {
          console.error("Failed to update user:", dbError);
          return NextResponse.json({ error: "Database update failed" }, { status: 500 });
        }
        break;
      }

      case "user.deleted": {
        try {
          await db.delete(users).where(eq(users.clerkId, data.id));
          console.log("User deleted from database:", data.id);
        } catch (dbError) {
          console.error("Failed to delete user:", dbError);
          return NextResponse.json({ error: "Database delete failed" }, { status: 500 });
        }
        break;
      }

      default:
        console.log(`Unhandled Clerk webhook event type: ${type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Clerk webhook error:", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
