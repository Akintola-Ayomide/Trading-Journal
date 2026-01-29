"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { Pencil, Trash2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EditTradeModal } from "./edit-trade-modal"

interface Trade {
  id: string
  createdAt: string
  asset: string
  entry: number
  exit: number
  profitLoss: number
  type: "long" | "short"
  emotion?: string
  notes?: string
}

interface TradeLogTableProps {
  refreshTrigger?: number
  onTradeDeleted?: () => void
  onTradeUpdated?: () => void
}

export function TradeLogTable({ refreshTrigger, onTradeDeleted, onTradeUpdated }: TradeLogTableProps) {
  const [trades, setTrades] = useState<Trade[]>([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [editingTrade, setEditingTrade] = useState<Trade | null>(null)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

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

  useEffect(() => {
    fetchTrades()
  }, [refreshTrigger])

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    if (!confirm("Are you sure you want to delete this trade?")) return

    try {
      setDeletingId(id)
      await api.trades.delete(id)
      await fetchTrades()
      onTradeDeleted?.()
    } catch (error) {
      console.error("Failed to delete trade:", error)
      alert("Failed to delete trade")
    } finally {
      setDeletingId(null)
    }
  }

  const handleEdit = (e: React.MouseEvent, trade: Trade) => {
    e.stopPropagation()
    setEditingTrade(trade)
    setIsEditModalOpen(true)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  return (
    <>
      <div className="border border-border rounded-lg overflow-hidden">
        <Table>
          <TableHeader className="bg-card/50">
            <TableRow className="border-b border-border hover:bg-card/50">
              <TableHead className="text-foreground">Date</TableHead>
              <TableHead className="text-foreground">Asset</TableHead>
              <TableHead className="text-foreground">Type</TableHead>
              <TableHead className="text-foreground text-right">Entry</TableHead>
              <TableHead className="text-foreground text-right">Exit</TableHead>
              <TableHead className="text-foreground text-right">P/L</TableHead>
              <TableHead className="text-foreground">Emotion</TableHead>
              <TableHead className="text-foreground text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                  Loading trades...
                </TableCell>
              </TableRow>
            ) : trades.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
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
                  <TableCell className="text-foreground font-semibold uppercase">{trade.asset}</TableCell>
                  <TableCell className="text-foreground">
                    <span className={`px-2 py-1 rounded text-[10px] uppercase font-bold ${trade.type === "long" ? "bg-[#00FF94]/10 text-[#00FF94]" : "bg-[#6B5BFF]/10 text-[#6B5BFF]"
                      }`}>
                      {trade.type}
                    </span>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">${trade.entry.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}</TableCell>
                  <TableCell className="text-right text-muted-foreground">${trade.exit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}</TableCell>
                  <TableCell className="text-right">
                    <span className={`font-semibold ${trade.profitLoss >= 0 ? "text-[#00FF94]" : "text-[#FF4C4C]"}`}>
                      {trade.profitLoss >= 0 ? "+" : ""}${trade.profitLoss.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </TableCell>
                  <TableCell className="text-foreground capitalize">{trade.emotion || "N/A"}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-foreground"
                        onClick={(e) => handleEdit(e, trade)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                        onClick={(e) => handleDelete(e, trade.id)}
                        disabled={deletingId === trade.id}
                      >
                        {deletingId === trade.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {editingTrade && (
        <EditTradeModal
          trade={editingTrade}
          open={isEditModalOpen}
          onOpenChange={setIsEditModalOpen}
          onTradeUpdated={() => {
            fetchTrades()
            onTradeUpdated?.()
          }}
        />
      )}
    </>
  )
}
