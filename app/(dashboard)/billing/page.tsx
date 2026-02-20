import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/db"
import { purchases } from "@/db/schema/purchases"
import { getCurrentUserSynced } from "@/lib/users"
import { eq, desc } from "drizzle-orm"
import { CreditCard, ExternalLink, AlertCircle } from "lucide-react"
import PortalButton from "../settings/portal-button"

export const dynamic = "force-dynamic"

export default async function BillingPage() {
  const { userId } = await auth()
  const dbUser = await getCurrentUserSynced()

  if (!userId) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold">Access Denied</h1>
        <p className="text-muted-foreground">You must be logged in.</p>
      </div>
    )
  }

  // Get user's purchase history
  const userPurchases = await db
    .select()
    .from(purchases)
    .where(eq(purchases.clerkId, userId))
    .orderBy(desc(purchases.createdAt))

  // Calculate totals
  const totalSpent = userPurchases
    .filter((p) => p.status === "completed")
    .reduce((sum, p) => sum + (p.amount || 0), 0)

  const hasActiveSubscription = userPurchases.some(
    (p) => p.status === "completed"
  )

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Billing & Subscription</h1>
        <p className="text-muted-foreground">
          Manage your subscription and payment methods.
        </p>
      </div>

      {/* Current Plan */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            Current Plan
          </CardTitle>
          <CardDescription>Your subscription details</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/30">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <p className="font-semibold text-lg">Free Plan</p>
                <Badge variant={hasActiveSubscription ? "default" : "secondary"}>
                  {hasActiveSubscription ? "Active" : "Current"}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                This is the foundation tier. Build your app on top of this boilerplate.
              </p>
            </div>
            <PortalButton userEmail={dbUser?.email || ""} />
          </div>

          {!hasActiveSubscription && (
            <div className="mt-4 p-4 border border-yellow-500/50 rounded-lg bg-yellow-500/5 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-500 mt-0.5" />
              <div>
                <p className="font-medium">No active subscription</p>
                <p className="text-sm text-muted-foreground">
                  You're on the free plan. Upgrade to access premium features.
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Manage your payment settings</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-4">
          <PortalButton userEmail={dbUser?.email || ""} />
          <a
            href="/pricing"
            className="p-4 border rounded-lg hover:bg-muted transition-colors flex items-center justify-between"
          >
            <div>
              <p className="font-medium">View Plans</p>
              <p className="text-sm text-muted-foreground">See available options</p>
            </div>
            <ExternalLink className="w-4 h-4 text-muted-foreground" />
          </a>
        </CardContent>
      </Card>

      {/* Billing History */}
      <Card>
        <CardHeader>
          <CardTitle>Billing History</CardTitle>
          <CardDescription>Your past transactions</CardDescription>
        </CardHeader>
        <CardContent>
          {userPurchases.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No billing history yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {userPurchases.map((purchase) => (
                <div
                  key={purchase.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-full ${
                      purchase.status === "completed"
                        ? "bg-green-100 text-green-600 dark:bg-green-900/20"
                        : purchase.status === "pending"
                          ? "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20"
                          : "bg-red-100 text-red-600 dark:bg-red-900/20"
                    }`}>
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">
                        {purchase.productName || "Purchase"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(purchase.createdAt).toLocaleDateString()} at{" "}
                        {new Date(purchase.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">
                      ${(purchase.amount / 100).toFixed(2)}
                    </p>
                    <Badge
                      variant={
                        purchase.status === "completed"
                          ? "default"
                          : purchase.status === "pending"
                            ? "secondary"
                            : "destructive"
                      }
                      className="text-xs"
                    >
                      {purchase.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Summary */}
          {userPurchases.length > 0 && (
            <div className="mt-6 pt-6 border-t">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total spent</span>
                <span className="font-medium">
                  ${(totalSpent / 100).toFixed(2)}
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
