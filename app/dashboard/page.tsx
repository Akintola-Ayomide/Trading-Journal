"use client"

import { Navigation } from "@/components/navigation"
import { PerformanceStats } from "@/components/performance-stats"
import { TradeLogTable } from "@/components/trade-log-table"
import { AIInsightsCard } from "@/components/ai-insights-card"
import { TradeEntryModal } from "@/components/trade-entry-modal"
import { Card } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { useState } from "react"

const assetDistribution = [
  { name: "BTC/USD", value: 35, fill: "#00FF94" },
  { name: "EUR/USD", value: 25, fill: "#6B5BFF" },
  { name: "ETH/USD", value: 25, fill: "#FF4C4C" },
  { name: "XRP/USD", value: 15, fill: "#00D9FF" },
]

export default function DashboardPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleTradeAdded = () => {
    setRefreshTrigger((prev) => prev + 1)
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground mt-1">November 2025</p>
            </div>
            <TradeEntryModal onTradeAdded={handleTradeAdded} />
          </div>

          {/* Performance Stats */}
          <PerformanceStats refreshTrigger={refreshTrigger} />

          {/* Charts Section */}
          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2 bg-card border border-border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Win/Loss Pattern</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={[
                    { day: "Mon", wins: 0, losses: 0 },
                    { day: "Tue", wins: 0, losses: 0 },
                    { day: "Wed", wins: 0, losses: 0 },
                    { day: "Thu", wins: 0, losses: 0 },
                    { day: "Fri", wins: 0, losses: 0 },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />
                  <XAxis dataKey="day" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1A1A1A",
                      border: "1px solid #333",
                      borderRadius: "4px",
                      color: "#fff",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="wins" fill="#00FF94" name="Wins" />
                  <Bar dataKey="losses" fill="#FF4C4C" name="Losses" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card className="bg-card border border-border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Asset Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={assetDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {assetDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1A1A1A",
                      border: "1px solid #333",
                      borderRadius: "4px",
                      color: "#fff",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* AI Insights */}
          <AIInsightsCard refreshTrigger={refreshTrigger} />

          {/* Trade Log */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Recent Trades</h2>
            <TradeLogTable
              refreshTrigger={refreshTrigger}
              onTradeDeleted={handleTradeAdded}
              onTradeUpdated={handleTradeAdded}
            />
          </div>
        </div>
      </main>
    </>
  )
}
