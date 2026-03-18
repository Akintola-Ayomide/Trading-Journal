"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { api } from "@/lib/api"

interface EditTradeModalProps {
    trade: any
    open: boolean
    onOpenChange: (open: boolean) => void
    onTradeUpdated: () => void
}

export function EditTradeModal({ trade, open, onOpenChange, onTradeUpdated }: EditTradeModalProps) {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [formData, setFormData] = useState({
        asset: "",
        entry: "",
        exit: "",
        type: "long",
        emotion: "",
        notes: "",
    })

    useEffect(() => {
        if (trade) {
            setFormData({
                asset: trade.asset,
                entry: trade.entry.toString(),
                exit: trade.exit.toString(),
                type: trade.type,
                emotion: trade.emotion || "",
                notes: trade.notes || "",
            })
        }
    }, [trade])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")
        setLoading(true)

        try {
            await api.trades.update(trade.id, {
                asset: formData.asset,
                entry: Number.parseFloat(formData.entry),
                exit: Number.parseFloat(formData.exit),
                type: formData.type,
                emotion: formData.emotion || null,
                notes: formData.notes || null,
            })

            onOpenChange(false)
            onTradeUpdated()
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to update trade")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="bg-card border-border">
                <DialogHeader>
                    <DialogTitle className="text-foreground">Edit Trade</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && <div className="text-sm text-[#FF4C4C] bg-background/50 p-3 rounded">{error}</div>}

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Asset</label>
                        <input
                            type="text"
                            placeholder="e.g., BTC/USD"
                            value={formData.asset}
                            onChange={(e) => setFormData({ ...formData, asset: e.target.value })}
                            required
                            className="w-full px-3 py-2 bg-background border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-2">Entry Price</label>
                            <input
                                type="number"
                                step="0.000001"
                                placeholder="0.00"
                                value={formData.entry}
                                onChange={(e) => setFormData({ ...formData, entry: e.target.value })}
                                required
                                className="w-full px-3 py-2 bg-background border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-2">Exit Price</label>
                            <input
                                type="number"
                                step="0.000001"
                                placeholder="0.00"
                                value={formData.exit}
                                onChange={(e) => setFormData({ ...formData, exit: e.target.value })}
                                required
                                className="w-full px-3 py-2 bg-background border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Trade Type</label>
                        <select
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            className="w-full px-3 py-2 bg-background border border-border rounded text-foreground focus:outline-none focus:border-primary"
                        >
                            <option value="long">Long</option>
                            <option value="short">Short</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Emotional Tag</label>
                        <select
                            value={formData.emotion}
                            onChange={(e) => setFormData({ ...formData, emotion: e.target.value })}
                            className="w-full px-3 py-2 bg-background border border-border rounded text-foreground focus:outline-none focus:border-primary"
                        >
                            <option value="">Select emotion</option>
                            <option value="confident">Confident</option>
                            <option value="anxious">Anxious</option>
                            <option value="patient">Patient</option>
                            <option value="rushed">Rushed</option>
                            <option value="disciplined">Disciplined</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Notes</label>
                        <textarea
                            placeholder="Trade notes and observations..."
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            className="w-full px-3 py-2 bg-background border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary resize-none h-24"
                        />
                    </div>

                    <div className="flex gap-2 pt-4">
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
                            Cancel
                        </Button>
                        <Button type="submit" className="flex-1" disabled={loading}>
                            {loading ? "Updating..." : "Update Trade"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
