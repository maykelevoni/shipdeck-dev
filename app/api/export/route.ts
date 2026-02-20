import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users } from "@/db/schema/users";
import { purchases } from "@/db/schema/purchases";
import { isAdmin } from "@/lib/auth";
import { objectsToCSV, csvResponse, getExportTimestamp, EXPORT_CONFIGS } from "@/lib/export";
import { withRateLimit } from "@/lib/rate-limit";
import { eq } from "drizzle-orm";

/**
 * GET /api/export?data=users|purchases|my-data|my-purchases
 *
 * Export data as CSV. Admins can export all data, regular users can only export their own data.
 * SECURITY: Rate limited to prevent data exfiltration and server overload.
 */
export async function GET(req: NextRequest) {
  // Apply rate limiting (10 exports per hour)
  const rateLimitResult = await withRateLimit(req, {
    limit: 10,
    window: 3600,
    key: "export",
  });
  if (rateLimitResult) return rateLimitResult;
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const searchParams = req.nextUrl.searchParams;
  const dataType = searchParams.get("data") || "users";
  const userIsAdmin = await isAdmin();

  try {
    switch (dataType) {
      case "users": {
        // Only admins can export all users
        if (!userIsAdmin) {
          return NextResponse.json(
            { error: "Forbidden. Admin access required." },
            { status: 403 }
          );
        }

        const allUsers = await db.select({
          id: users.id,
          email: users.email,
          name: users.name,
          role: users.role,
          avatarUrl: users.avatarUrl,
          bio: users.bio,
          createdAt: users.createdAt,
          updatedAt: users.updatedAt,
        }).from(users);

        const csvContent = objectsToCSV(allUsers, EXPORT_CONFIGS.users);
        return csvResponse(
          csvContent,
          `${EXPORT_CONFIGS.users.filename}-${getExportTimestamp()}.csv`
        );
      }

      case "purchases": {
        // Only admins can export all purchases
        if (!userIsAdmin) {
          return NextResponse.json(
            { error: "Forbidden. Admin access required." },
            { status: 403 }
          );
        }

        const allPurchases = await db.select({
          id: purchases.id,
          clerkId: purchases.clerkId,
          stripeCustomerId: purchases.stripeCustomerId,
          stripeSessionId: purchases.stripeSessionId,
          stripePaymentIntentId: purchases.stripePaymentIntentId,
          amount: purchases.amount,
          currency: purchases.currency,
          status: purchases.status,
          productName: purchases.productName,
          createdAt: purchases.createdAt,
          updatedAt: purchases.updatedAt,
        }).from(purchases);

        const csvContent = objectsToCSV(allPurchases, EXPORT_CONFIGS.purchases);
        return csvResponse(
          csvContent,
          `${EXPORT_CONFIGS.purchases.filename}-${getExportTimestamp()}.csv`
        );
      }

      case "my-data": {
        // Users can export their own data
        const myData = await db.select({
          id: users.id,
          email: users.email,
          name: users.name,
          role: users.role,
          avatarUrl: users.avatarUrl,
          bio: users.bio,
          createdAt: users.createdAt,
          updatedAt: users.updatedAt,
        }).from(users).where(eq(users.clerkId, userId));

        if (myData.length === 0) {
          return NextResponse.json(
            { error: "No data found for your account" },
            { status: 404 }
          );
        }

        const csvContent = objectsToCSV(myData, {
          filename: "my-data",
          headers: ["id", "email", "name", "role", "avatarUrl", "bio", "createdAt", "updatedAt"],
        });
        return csvResponse(csvContent, `my-data-${getExportTimestamp()}.csv`);
      }

      case "my-purchases": {
        // Users can export their own purchase history
        const myPurchases = await db.select({
          id: purchases.id,
          stripeCustomerId: purchases.stripeCustomerId,
          stripeSessionId: purchases.stripeSessionId,
          stripePaymentIntentId: purchases.stripePaymentIntentId,
          amount: purchases.amount,
          currency: purchases.currency,
          status: purchases.status,
          productName: purchases.productName,
          createdAt: purchases.createdAt,
          updatedAt: purchases.updatedAt,
        }).from(purchases).where(eq(purchases.clerkId, userId));

        const csvContent = objectsToCSV(myPurchases, {
          filename: "my-purchases",
          headers: ["id", "stripeCustomerId", "stripeSessionId", "stripePaymentIntentId", "amount", "currency", "status", "productName", "createdAt", "updatedAt"],
        });
        return csvResponse(csvContent, `my-purchases-${getExportTimestamp()}.csv`);
      }

      default:
        return NextResponse.json(
          { error: "Invalid data type. Use: users, purchases, my-data, or my-purchases" },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error("Export error:", error);
    return NextResponse.json(
      { error: "Failed to export data" },
      { status: 500 }
    );
  }
}
