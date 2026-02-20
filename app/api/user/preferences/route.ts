import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await db
      .select({ preferences: users.preferences })
      .from(users)
      .where(eq(users.clerkId, userId))
      .limit(1);

    const prefs = user[0]?.preferences || {
      emailNotifications: true,
      productUpdates: true,
      marketingEmails: false,
    };

    return NextResponse.json(prefs);
  } catch (error) {
    console.error("Get preferences error:", error);
    return NextResponse.json({ error: "Failed to get preferences" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { emailNotifications, productUpdates, marketingEmails } = body;

    const preferences = {
      emailNotifications: Boolean(emailNotifications),
      productUpdates: Boolean(productUpdates),
      marketingEmails: Boolean(marketingEmails),
    };

    await db
      .update(users)
      .set({ preferences, updatedAt: new Date() })
      .where(eq(users.clerkId, userId));

    return NextResponse.json(preferences);
  } catch (error) {
    console.error("Update preferences error:", error);
    return NextResponse.json({ error: "Failed to update preferences" }, { status: 500 });
  }
}
