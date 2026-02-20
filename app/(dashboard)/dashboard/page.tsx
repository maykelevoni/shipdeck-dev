import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { auth } from "@clerk/nextjs/server"
import { getCurrentUserSynced } from "@/lib/users"
import { hasActivePurchase } from "@/lib/purchases"
import {
  Settings,
  CreditCard,
  ArrowRight,
  CheckCircle2,
  BarChart3,
  Users,
  Zap,
  Download,
  Lock,
} from "lucide-react"
import Link from "next/link"
import { Suspense } from "react"

// Protected Content component for paid users
function ProtectedContent() {
  const downloads = [
    { name: "ShipDeck Source Code", size: "~2.5 MB", format: "ZIP" },
    { name: "Documentation PDF", size: "~1.2 MB", format: "PDF" },
    { name: "Claude Skills Pack", size: "~50 KB", format: "JSON" },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Downloads</CardTitle>
        <CardDescription>Your purchased files and resources</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {downloads.map((item) => (
            <div key={item.name} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Download className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.size} • {item.format}</p>
                </div>
              </div>
              <Button size="sm" variant="outline">
                Download
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// Upgrade CTA for free users
function UpgradeCard() {
  return (
    <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
      <CardContent className="p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <Lock className="w-6 h-6 text-primary" />
        </div>
        <h3 className="text-lg font-semibold mb-2">Unlock Full Access</h3>
        <p className="text-sm text-muted-foreground mb-6 max-w-sm mx-auto">
          Get the complete ShipDeck source code, documentation, and all future updates.
        </p>
        <Link href="/pricing">
          <Button>
            View Pricing
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}

// Account Status component
async function AccountStatus() {
  const { userId } = await auth()
  const dbUser = await getCurrentUserSynced()
  const hasPurchased = userId ? await hasActivePurchase(userId) : false

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Account Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">License</span>
            <Badge variant={hasPurchased ? "default" : "secondary"}>
              {hasPurchased ? "Full Access" : "Free"}
            </Badge>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Status</span>
            <Badge variant="default" className="bg-green-500 text-white">Active</Badge>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Member Since</span>
            <span>
              {dbUser?.createdAt
                ? new Date(dbUser.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })
                : "—"}
            </span>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t space-y-2">
          <Link href="/settings">
            <Button variant="outline" size="sm" className="w-full justify-between">
              <span>Account Settings</span>
              <Settings className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/pricing">
            <Button variant={hasPurchased ? "outline" : "default"} size="sm" className="w-full justify-between">
              <span>{hasPurchased ? "Manage License" : "Upgrade to Full Access"}</span>
              <CreditCard className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

// Stats Cards
function StatsCards() {
  const stats = [
    { label: "Active Users", value: "—", icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Revenue", value: "—", icon: CreditCard, color: "text-green-500", bg: "bg-green-500/10" },
    { label: "Conversion", value: "—%", icon: BarChart3, color: "text-purple-500", bg: "bg-purple-500/10" },
  ]

  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

export default async function DashboardPage() {
  const { userId } = await auth()
  const dbUser = await getCurrentUserSynced()
  const hasPurchased = userId ? await hasActivePurchase(userId) : false

  return (
    <>
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                {dbUser?.name
                  ? `Welcome back, ${dbUser.name.split(" ")[0]}!`
                  : "Welcome to your dashboard!"
                }
              </h1>
              <p className="text-muted-foreground">
                {userId
                  ? "Manage your account and view your stats."
                  : "Sign in to access your dashboard."}
              </p>
            </div>
            {hasPurchased && (
              <Badge className="bg-green-500 text-white">Full Access</Badge>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Left Column - Main Content */}
          <div className="md:col-span-2 space-y-6">
            <StatsCards />

            {/* Protected Content - Only for paid users */}
            {hasPurchased ? (
              <ProtectedContent />
            ) : (
              <UpgradeCard />
            )}

            {/* Empty State - Your Data Here */}
            <Card className="border-dashed border-2">
              <CardContent className="p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Your Data, Your Way</h3>
                <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
                  Start building your product. Add your own stats, charts, and data to make this dashboard yours.
                </p>
                <div className="flex justify-center gap-3">
                  <Link href="/settings">
                    <Button variant="outline" size="sm">
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </Button>
                  </Link>
                  <Link href="/billing">
                    <Button variant="outline" size="sm">
                      <CreditCard className="w-4 h-4 mr-2" />
                      Billing
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Integrations Status */}
            <Card>
              <CardHeader>
                <CardTitle>Integrations</CardTitle>
                <CardDescription>Your connected services</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "Authentication", status: "Active", icon: "🔐" },
                    { name: "Database", status: "Connected", icon: "🗄️" },
                    { name: "Payments", status: "Ready", icon: "💳" },
                    { name: "Email", status: "Ready", icon: "📧" },
                    { name: "Analytics", status: "Ready", icon: "📊" },
                  ].map((item) => (
                    <div key={item.name} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{item.icon}</span>
                        <span className="font-medium text-sm">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        <span className="text-xs text-muted-foreground">{item.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            <Suspense fallback={<div className="h-48" />}>
              <AccountStatus />
            </Suspense>

            {/* Help Card */}
            <Card className="bg-muted/30">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Need Help?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Check out our documentation for guides and tutorials.
                </p>
                <Link href="/docs">
                  <Button variant="outline" size="sm" className="w-full">
                    View Documentation
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  )
}
