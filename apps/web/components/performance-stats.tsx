"use client"

import { Card } from "@/components/ui/card"
import { useEffect, useState } from "react"
import { api } from "@/lib/api"

interface StatProps {
  label: string
  value: string | number
  subtext?: string
  highlight?: "positive" | "negative" | "neutral"
  loading?: boolean
}

function StatCard({ label, value, subtext, highlight, loading }: StatProps) {
  const getHighlightColor = () => {
    switch (highlight) {
      case "positive":
        return "text-[#00FF94]"
      case "negative":
        return "text-[#FF4C4C]"
      default:
        return "text-foreground"
    }
  }

  return (
    <Card className="bg-card border border-border p-6">
      <p className="text-muted-foreground text-sm mb-2">{label}</p>
      <p className={`text-3xl font-bold ${getHighlightColor()}`}>{loading ? "..." : value}</p>
      {subtext && <p className="text-xs text-muted-foreground mt-2">{subtext}</p>}
    </Card>
  )
}

interface PerformanceStatsProps {
  stats: any
  loading: boolean
}

export function PerformanceStats({ stats, loading }: PerformanceStatsProps) {
  if (loading || !stats)
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Trades" value="..." loading={true} highlight="neutral" />
        <StatCard label="Win Rate" value="..." loading={true} highlight="neutral" />
        <StatCard label="Total P/L" value="..." loading={true} highlight="neutral" />
        <StatCard label="Avg Win" value="..." loading={true} highlight="neutral" />
      </div>
    )

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard label="Total Trades" value={stats.totalTrades} highlight="neutral" />
      <StatCard
        label="Win Rate"
        value={`${stats.winRate}%`}
        highlight={Number.parseFloat(stats.winRate) >= 50 ? "positive" : "negative"}
      />
      <StatCard
        label="Total P/L"
        value={`$${Number.parseFloat(stats.totalProfitLoss).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        highlight={Number.parseFloat(stats.totalProfitLoss) >= 0 ? "positive" : "negative"}
      />
      <StatCard
        label="Avg Win"
        value={`$${Number.parseFloat(stats.avgWin).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        highlight={Number.parseFloat(stats.avgWin) >= 0 ? "positive" : "negative"}
      />
    </div>
  )
}
