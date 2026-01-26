"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LinkIcon, Loader2 } from "lucide-react"
import { authClient } from "@/lib/auth-client"

export default function ProfilePage() {
  const { data: session } = authClient.useSession()

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  const user = session.user

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Profile</h1>
            <p className="text-muted-foreground mt-1">Manage your account and integrations</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Profile Info */}
            <Card className="lg:col-span-1 bg-card border border-border p-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-foreground text-2xl font-bold mb-4 uppercase">
                  {user.name ? user.name.charAt(0) : "U"}
                </div>
                <h3 className="text-lg font-semibold text-foreground">{user.name || "User"}</h3>
                <p className="text-sm text-muted-foreground mt-1">{user.email}</p>
                <Button className="mt-4 w-full">Edit Profile</Button>
              </div>
            </Card>

            {/* Stats */}
            <div className="lg:col-span-2 space-y-4">
              <Card className="bg-card border border-border p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Trading Summary</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-muted-foreground text-sm">Total Trades</p>
                    <p className="text-2xl font-bold text-foreground">--</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Win Rate</p>
                    <p className="text-2xl font-bold text-[#00FF94]">--%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Total P/L</p>
                    <p className="text-2xl font-bold text-[#00FF94]">$0.00</p>
                  </div>
                </div>
              </Card>

              <Card className="bg-card border border-border p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">AI-Generated Summary</h3>
                <p className="text-foreground mb-3">
                  Log more trades to generate personalized AI insights.
                </p>
                <p className="text-sm text-muted-foreground">No data available yet</p>
              </Card>
            </div>
          </div>

          {/* Exchange Accounts */}
          <Card className="bg-card border border-border p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Linked Exchange Accounts</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 border border-border rounded bg-background/50">
                <div className="flex items-center gap-3">
                  <LinkIcon className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Binance</p>
                    <p className="text-xs text-muted-foreground">API connected</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Manage
                </Button>
              </div>
            </div>
          </Card>

          {/* Account Settings */}
          <Card className="bg-card border border-border p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Account Settings</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border-b border-border">
                <span className="text-foreground">Email Notifications</span>
                <Button variant="outline" size="sm">
                  Off
                </Button>
              </div>
              <div className="flex items-center justify-between p-3">
                <span className="text-foreground">Data Export</span>
                <Button variant="outline" size="sm">
                  Export
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </>
  )
}
