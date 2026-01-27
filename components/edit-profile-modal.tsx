"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authClient } from "@/lib/auth-client"
import { Loader2 } from "lucide-react"

interface EditProfileModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    currentUser: any
}

export function EditProfileModal({ open, onOpenChange, currentUser }: EditProfileModalProps) {
    const [name, setName] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    useEffect(() => {
        if (currentUser) {
            setName(currentUser.name || "")
        }
    }, [currentUser])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")

        try {
            await authClient.updateUser({
                name: name,
            })
            onOpenChange(false)
        } catch (err: any) {
            setError(err.message || "Failed to update username")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="bg-card border-border sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="text-foreground">Edit Account Details</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-6 pt-4">
                    {error && <div className="text-sm text-[#FF4C4C] bg-red-500/10 p-3 rounded border border-red-500/20">{error}</div>}

                    <div className="space-y-2">
                        <Label htmlFor="username" className="text-foreground">Username / Full Name</Label>
                        <Input
                            id="username"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your name"
                            required
                            className="bg-background border-border"
                        />
                        <p className="text-xs text-muted-foreground">
                            This is how you will appear in rapports and insights.
                        </p>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-foreground opacity-50">Email Address (Locked)</Label>
                        <Input
                            value={currentUser?.email || ""}
                            disabled
                            className="bg-muted/50 border-border cursor-not-allowed opacity-50"
                        />
                    </div>

                    <div className="flex gap-3 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="flex-1"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Updating...
                                </>
                            ) : (
                                "Save Changes"
                            )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
