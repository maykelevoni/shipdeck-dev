import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/db"
import { users } from "@/db/schema/users"
import { isAdminByClerkId } from "@/lib/auth"
import { UserIcon, Mail, Crown, Shield, Search, Edit2 } from "lucide-react"
import { Suspense } from "react"
import { eq } from "drizzle-orm"

export const dynamic = "force-dynamic"

// Admin stats component
async function AdminStats() {
  const [allUsers, admins, oneWeekAgo] = await Promise.all([
    db.select().from(users),
    db.select().from(users).where(eq(users.role, "admin")),
    db.select({ createdAt: users.createdAt }).from(users),
  ])

  const recentUsers = oneWeekAgo.filter((u) => {
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    return new Date(u.createdAt) >= weekAgo
  })

  return (
    <div className="grid md:grid-cols-3 gap-4 mb-8">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Total Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{allUsers.length}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Admins</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{admins.length}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">New This Week</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{recentUsers.length}</div>
        </CardContent>
      </Card>
    </div>
  )
}

function AdminStatsSkeleton() {
  return (
    <div className="grid md:grid-cols-3 gap-4 mb-8">
      {[1, 2, 3].map((i) => (
        <Card key={i}>
          <CardHeader className="pb-3">
            <div className="h-4 bg-muted animate-pulse rounded w-24" />
          </CardHeader>
          <CardContent>
            <div className="h-8 bg-muted animate-pulse rounded w-16" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

async function UserList({ search }: { search?: string }) {
  const allUsers = await db
    .select()
    .from(users)
    .orderBy(users.createdAt)

  const filteredUsers = search
    ? allUsers.filter(
        (u) =>
          u.name?.toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase())
      )
    : allUsers

  return (
    <div className="space-y-3">
      {filteredUsers.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          {search ? "No users found matching your search." : "No users yet."}
        </div>
      ) : (
        filteredUsers.map((user) => (
          <div
            key={user.id}
            className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-full ${
                user.role === "admin"
                  ? "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20"
                  : "bg-muted"
              }`}>
                {user.role === "admin" ? (
                  <Crown className="w-4 h-4" />
                ) : (
                  <UserIcon className="w-4 h-4" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-medium">{user.name || "No name"}</p>
                  <Badge variant={user.role === "admin" ? "default" : "secondary"} className="text-xs">
                    {user.role}
                  </Badge>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Mail className="w-3 h-3" />
                  {user.email}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                {new Date(user.createdAt).toLocaleDateString()}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                title="Edit user"
              >
                <Edit2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>
}) {
  const { userId } = await auth()
  if (!userId) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold">Access Denied</h1>
        <p className="text-muted-foreground">You must be logged in.</p>
      </div>
    )
  }

  const is_admin = await isAdminByClerkId(userId)
  if (!is_admin) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold">Access Denied</h1>
        <p className="text-muted-foreground">Admin access required.</p>
      </div>
    )
  }

  const params = await searchParams
  const search = params.search

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="w-6 h-6 text-primary" />
          <h1 className="text-3xl font-bold">User Management</h1>
        </div>
        <p className="text-muted-foreground">
          View and manage all users in the system.
        </p>
      </div>

      {/* Stats */}
      <Suspense fallback={<AdminStatsSkeleton />}>
        <AdminStats />
      </Suspense>

      {/* Search */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by name or email..."
              className="pl-10"
              defaultValue={search}
            />
          </div>
        </CardContent>
      </Card>

      {/* User List */}
      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
          <CardDescription>
            Manage user accounts and permissions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<div className="text-center py-8">Loading...</div>}>
            <UserList search={search} />
          </Suspense>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Admin Actions</CardTitle>
          <CardDescription>Quick access to management tools</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <a
              href="/api/export?data=users"
              className="p-4 border rounded-lg hover:bg-muted transition-colors"
            >
              <h3 className="font-semibold mb-1">Export All Users</h3>
              <p className="text-sm text-muted-foreground">Download user list as CSV</p>
            </a>
            <a
              href="/admin"
              className="p-4 border rounded-lg hover:bg-muted transition-colors"
            >
              <h3 className="font-semibold mb-1">Admin Dashboard</h3>
              <p className="text-sm text-muted-foreground">View system statistics</p>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
