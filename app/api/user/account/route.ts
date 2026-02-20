import { NextResponse } from "next/server";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";

export async function DELETE() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Delete user from database (cascade handles purchases, notifications, etc.)
    await db.delete(users).where(eq(users.clerkId, userId));
    console.log("User deleted from database:", userId);

    // Attempt to delete from Clerk (non-blocking)
    try {
      const client = await clerkClient();
      await client.users.deleteUser(userId);
      console.log("User deleted from Clerk:", userId);
    } catch (clerkError) {
      console.error("Failed to delete user from Clerk (non-blocking):", clerkError);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete account error:", error);
    return NextResponse.json(
      { error: "Failed to delete account" },
      { status: 500 }
    );
  }
}
