import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/db"
import { users } from "@/db/schema/users"
import { purchases } from "@/db/schema/purchases"
import { count, eq } from "drizzle-orm"
import { Users, DollarSign, TrendingUp, Crown, Download, UserCheck, FileText, Shield, BarChart3 } from "lucide-react"
import { isAdminByClerkId } from "@/lib/auth"
import Link from "next/link"

export const dynamic = "force-dynamic"

export default async function AdminPage() {
  const { userId } = await auth()
  if (!userId) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <Shield className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
          <p className="text-muted-foreground">You must be logged in to view this page.</p>
        </div>
      </div>
    )
  }

  // Verify admin status
  const is_admin = await isAdminByClerkId(userId)
  if (!is_admin) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <Crown className="w-16 h-16 mx-auto mb-4 text-yellow-500" />
          <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
          <p className="text-muted-foreground">You don't have permission to view this page.</p>
        </div>
      </div>
    )
  }

  // Fetch stats
  const [userCount, purchaseCount, recentPurchaseResult, recentUsersResult] = await Promise.all([
    db.select({ count: count() }).from(users),
    db.select({ count: count() }).from(purchases),
    db
      .select({
        id: purchases.id,
        amount: purchases.amount,
        status: purchases.status,
        productName: purchases.productName,
        createdAt: purchases.createdAt,
      })
      .from(purchases)
      .orderBy(purchases.createdAt)
      .limit(5),
    db
      .select({
        id: users.id,
        email: users.email,
        name: users.name,
        role: users.role,
        createdAt: users.createdAt,
      })
      .from(users)
      .orderBy(users.createdAt)
      .limit(5),
  ])

  // Calculate revenue from completed purchases
  const revenueResult = await db
    .select({ total: purchases.amount })
    .from(purchases)
    .where(eq(purchases.status, "completed"))

  const totalRevenue = revenueResult.reduce((sum, p) => sum + (p.total || 0), 0)

  const recentPurchases = recentPurchaseResult
  const recentUsers = recentUsersResult

  const stats = userCount[0]?.count || 0

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-yellow-500/10 rounded-lg">
            <Crown className="w-6 h-6 text-yellow-500" />
          </div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        </div>
        <p className="text-muted-foreground">
          Monitor your application and manage your business.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <Users className="w-4 h-4 text-blue-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userCount[0]?.count || 0}</div>
            <p className="text-xs text-muted-foreground">Registered users</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Purchases</CardTitle>
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <DollarSign className="w-4 h-4 text-purple-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{purchaseCount[0]?.count || 0}</div>
            <p className="text-xs text-muted-foreground">All transactions</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <div className="p-2 bg-green-500/10 rounded-lg">
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${(totalRevenue / 100).toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Completed purchases</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Your Role</CardTitle>
            <div className="p-2 bg-yellow-500/10 rounded-lg">
              <Crown className="w-4 h-4 text-yellow-500" />
            </div>
          </CardHeader>
          <CardContent>
            <Badge className="bg-yellow-500 text-white">
              Admin
            </Badge>
            <p className="text-xs text-muted-foreground mt-1">Full access enabled</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common administrative tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-3">
            <a
              href="/api/export?data=users"
              className="flex items-center gap-3 p-4 border rounded-lg hover:bg-muted transition-colors group"
            >
              <div className="p-2 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                <Download className="w-4 h-4 text-blue-500" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Export Users</h3>
                <p className="text-xs text-muted-foreground">Download CSV</p>
              </div>
            </a>
            <a
              href="/api/export?data=purchases"
              className="flex items-center gap-3 p-4 border rounded-lg hover:bg-muted transition-colors group"
            >
              <div className="p-2 bg-purple-500/10 rounded-lg group-hover:bg-purple-500/20 transition-colors">
                <Download className="w-4 h-4 text-purple-500" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Export Sales</h3>
                <p className="text-xs text-muted-foreground">Download CSV</p>
              </div>
            </a>
            <Link
              href="/admin/users"
              className="flex items-center gap-3 p-4 border rounded-lg hover:bg-muted transition-colors group"
            >
              <div className="p-2 bg-green-500/10 rounded-lg group-hover:bg-green-500/20 transition-colors">
                <UserCheck className="w-4 h-4 text-green-500" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Manage Users</h3>
                <p className="text-xs text-muted-foreground">Roles & access</p>
              </div>
            </Link>
            <Link
              href="/admin/audit"
              className="flex items-center gap-3 p-4 border rounded-lg hover:bg-muted transition-colors group"
            >
              <div className="p-2 bg-orange-500/10 rounded-lg group-hover:bg-orange-500/20 transition-colors">
                <FileText className="w-4 h-4 text-orange-500" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Audit Logs</h3>
                <p className="text-xs text-muted-foreground">View activity</p>
              </div>
            </Link>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent Users */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Users</CardTitle>
            <CardDescription>Latest registrations</CardDescription>
          </CardHeader>
          <CardContent>
            {recentUsers.length === 0 ? (
              <div className="text-center py-8">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-muted flex items-center justify-center">
                  <Users className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground mb-1">No users yet</p>
                <p className="text-xs text-muted-foreground">Users will appear here when they sign up</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-xs font-medium text-primary">
                          {(user.name || user.email || "U").charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">{user.name || "No name"}</p>
                        <p className="text-xs text-muted-foreground truncate max-w-[150px]">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={user.role === "admin" ? "default" : "secondary"} className="text-xs">
                        {user.role}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Purchases */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Purchases</CardTitle>
            <CardDescription>Latest transactions</CardDescription>
          </CardHeader>
          <CardContent>
            {recentPurchases.length === 0 ? (
              <div className="text-center py-8">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-muted flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground mb-1">No purchases yet</p>
                <p className="text-xs text-muted-foreground">Completed transactions will appear here</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentPurchases.map((purchase) => (
                  <div key={purchase.id} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div>
                      <p className="font-medium text-sm">{purchase.productName || "Purchase"}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(purchase.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">
                        ${(purchase.amount / 100).toFixed(2)}
                      </span>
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
          </CardContent>
        </Card>
      </div>

      {/* Admin Welcome Banner */}
      {stats === 0 && (
        <Card className="mt-8 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-500/20 rounded-lg">
                <BarChart3 className="w-6 h-6 text-blue-500" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">Welcome to your admin dashboard</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  This is your command center. Monitor metrics, manage users, and track revenue all in one place.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    View Documentation
                  </Button>
                  <Button size="sm">
                    Getting Started
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
