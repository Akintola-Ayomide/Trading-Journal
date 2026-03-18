"use client";

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Loader2, TrendingUp, TrendingDown, Target, Zap } from "lucide-react"
import { authClient } from "@/lib/auth-client"
import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { EditProfileModal } from "@/components/edit-profile-modal"

export default function ProfilePage() {
  const { data: session } = authClient.useSession()
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isExporting, setIsExporting] = useState(false)

  const handleExport = async () => {
    try {
      setIsExporting(true)
      const trades = await api.trades.getAll()

      if (!trades || trades.length === 0) {
        alert("No trades found to export.")
        return
      }

      // Define CSV headers
      const headers = ["Date", "Asset", "Type", "Entry", "Exit", "P/L", "Emotion", "Notes"]

      // Map trades to CSV rows
      const rows = trades.map((trade: any) => [
        new Date(trade.createdAt).toLocaleDateString(),
        `"${trade.asset}"`,
        trade.type,
        trade.entry,
        trade.exit,
        trade.profitLoss,
        `"${trade.emotion || "N/A"}"`,
        `"${(trade.notes || "").replace(/"/g, '""')}"` // Escape quotes for CSV
      ])

      // Combine headers and rows
      const csvContent = [
        headers.join(","),
        ...rows.map((row: any[]) => row.join(","))
      ].join("\n")

      // Create blob and download
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.setAttribute("href", url)
      link.setAttribute("download", `traderedge_export_${new Date().toISOString().split('T')[0]}.csv`)
      link.style.visibility = "hidden"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error("Export error:", error)
      alert("Failed to export trades. Please try again.")
    } finally {
      setIsExporting(false)
    }
  }

  useEffect(() => {
    async function fetchProfileData() {
      try {
        const data = await api.trades.getStats()
        setStats(data)
      } catch (err) {
        console.error("Failed to fetch profile stats:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchProfileData()
  }, [])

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
            <p className="text-muted-foreground mt-1">Manage your account and view trading performance</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Profile Info */}
            <Card className="lg:col-span-1 bg-card border border-border p-6 h-fit">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center text-3xl font-bold mb-4 uppercase border-2 border-primary/30">
                  {user.name ? user.name.charAt(0) : "U"}
                </div>
                <h3 className="text-xl font-bold text-foreground">{user.name || "User"}</h3>
                <p className="text-sm text-muted-foreground mt-1">{user.email}</p>
                <div className="w-full h-[1px] bg-border my-6" />
                <div className="w-full text-left space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Member Since</span>
                    <span className="text-foreground font-medium">
                      {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Account Status</span>
                    <span className="text-[#00FF94] font-medium flex items-center gap-1">
                      <Zap className="w-3 h-3 fill-current" /> Active
                    </span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="mt-6 w-full border-primary/50 text-primary hover:bg-primary/10"
                  onClick={() => setIsEditModalOpen(true)}
                >
                  Edit Account Details
                </Button>
              </div>
            </Card>

            {/* Stats & Insights */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-card border border-border p-6">
                <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" /> Performance Overview
                </h3>
                {loading ? (
                  <div className="h-24 flex items-center justify-center">
                    <Loader2 className="w-6 h-6 animate-spin text-primary" />
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="space-y-1">
                      <p className="text-muted-foreground text-xs uppercase tracking-wider font-semibold">Trades</p>
                      <p className="text-2xl font-bold text-foreground">{stats?.totalTrades || 0}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-muted-foreground text-xs uppercase tracking-wider font-semibold">Win Rate</p>
                      <p className={`text-2xl font-bold ${Number(stats?.winRate) >= 50 ? "text-[#00FF94]" : "text-[#FF4C4C]"}`}>
                        {stats?.winRate || "0.00"}%
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-muted-foreground text-xs uppercase tracking-wider font-semibold">Net P/L</p>
                      <p className={`text-2xl font-bold ${Number(stats?.totalProfitLoss) >= 0 ? "text-[#00FF94]" : "text-[#FF4C4C]"}`}>
                        ${stats?.totalProfitLoss || "0.00"}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-muted-foreground text-xs uppercase tracking-wider font-semibold">Avg Win</p>
                      <p className="text-2xl font-bold text-foreground">${stats?.avgWin || "0.00"}</p>
                    </div>
                  </div>
                )}
              </Card>

              <Card className="bg-card border border-border p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" /> Profile Status
                  </h3>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded font-bold uppercase">
                    Beta
                  </span>
                </div>
                <div className="space-y-4">
                  <p className="text-foreground leading-relaxed">
                    Your trading journey is being tracked. Based on your <strong>{stats?.totalTrades || 0}</strong> trades,
                    you are currently maintaining a <strong>{stats?.winRate || 0}%</strong> win rate.
                  </p>
                  <p className="text-sm text-muted-foreground italic border-l-2 border-primary/30 pl-4 py-1">
                    Tip: Professional traders often maintain a journal for at least 3 months before adjusting their main strategy.
                  </p>
                </div>
              </Card>

              {/* Account Management */}
              <Card className="bg-card border border-border p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Account Management</h3>
                <div className="space-y-1">
                  <div className="flex items-center justify-between p-4 bg-background/50 rounded border border-border">
                    <div>
                      <p className="text-foreground font-medium">Export Trading Data</p>
                      <p className="text-xs text-muted-foreground">Download your entire trade history as JSON/CSV</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleExport}
                      disabled={isExporting}
                    >
                      {isExporting ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : null}
                      {isExporting ? "Exporting..." : "Export"}
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <EditProfileModal
        open={isEditModalOpen}
        onOpenChange={setIsEditModalOpen}
        currentUser={user}
      />
    </>
  )
}
