"use client"

import { Navigation } from "@/components/navigation"
import { TradeLogTable } from "@/components/trade-log-table"
import { TradeEntryModal } from "@/components/trade-entry-modal"
import { useState } from "react"

export default function TradesPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Trade Log</h1>
              <p className="text-muted-foreground mt-1">View and manage all your trades</p>
            </div>
            <TradeEntryModal onTradeAdded={() => setRefreshTrigger((p) => p + 1)} />
          </div>

          <TradeLogTable refreshTrigger={refreshTrigger} />
        </div>
      </main>
    </>
  )
}
