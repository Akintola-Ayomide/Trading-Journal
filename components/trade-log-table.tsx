"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useEffect, useState } from "react"
import { api } from "@/lib/api"

interface Trade {
  id: string
  createdAt: string
  asset: string
  entry: number
  exit: number
  profitLoss: number
  type: "long" | "short"
  emotion?: string
}

interface TradeLogTableProps {
  refreshTrigger?: number
}

export function TradeLogTable({ refreshTrigger }: TradeLogTableProps) {
  const [trades, setTrades] = useState<Trade[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTrades = async () => {
      try {
        setLoading(true)
        const data = await api.trades.getAll()
        setTrades(data)
      } catch (error) {
        console.error("Failed to fetch trades:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchTrades()
  }, [refreshTrigger])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <Table>
        <TableHeader className="bg-card/50">
          <TableRow className="border-b border-border hover:bg-card/50">
            <TableHead className="text-foreground">Date</TableHead>
            <TableHead className="text-foreground">Asset</TableHead>
            <TableHead className="text-foreground text-right">Entry</TableHead>
            <TableHead className="text-foreground text-right">Exit</TableHead>
            <TableHead className="text-foreground text-right">P/L</TableHead>
            <TableHead className="text-foreground">Emotion</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                Loading trades...
              </TableCell>
            </TableRow>
          ) : trades.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                No trades yet. Log your first trade!
              </TableCell>
            </TableRow>
          ) : (
            trades.map((trade) => (
              <TableRow
                key={trade.id}
                className="border-b border-border hover:bg-card/50 transition-colors cursor-pointer"
              >
                <TableCell className="text-foreground">{formatDate(trade.createdAt)}</TableCell>
                <TableCell className="text-foreground font-semibold">{trade.asset}</TableCell>
                <TableCell className="text-right text-muted-foreground">${trade.entry.toFixed(2)}</TableCell>
                <TableCell className="text-right text-muted-foreground">${trade.exit.toFixed(2)}</TableCell>
                <TableCell className="text-right">
                  <span className={`font-semibold ${trade.profitLoss >= 0 ? "text-[#00FF94]" : "text-[#FF4C4C]"}`}>
                    {trade.profitLoss >= 0 ? "+" : ""}${trade.profitLoss.toFixed(2)}
                  </span>
                </TableCell>
                <TableCell className="text-foreground capitalize">{trade.emotion || "N/A"}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
