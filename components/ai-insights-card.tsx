"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lightbulb, TrendingDown, AlertCircle, Loader2 } from "lucide-react"
import { useState, useEffect } from "react"
import { api } from "@/lib/api"

interface InsightsCardProps {
  refreshTrigger?: number
}

export function AIInsightsCard({ refreshTrigger }: InsightsCardProps) {
  const [insights, setInsights] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchInsights()
  }, [refreshTrigger])

  const fetchInsights = async () => {
    try {
      setLoading(true)
      const data = await api.insights.getAll()
      setInsights(data.slice(0, 2)) // Show latest 2 insights
    } catch (err) {
      console.error("Failed to fetch insights:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateInsights = async () => {
    try {
      setGenerating(true)
      setError("")
      await api.insights.generate()
      await fetchInsights()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate insights")
    } finally {
      setGenerating(false)
    }
  }

  return (
    <Card className="bg-card border border-border p-6">
      <div className="flex items-start gap-4">
        <Lightbulb className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-3">AI Insights</h3>
          <div className="space-y-3">
            {loading ? (
              <div className="text-sm text-muted-foreground py-4">Loading insights...</div>
            ) : insights.length === 0 ? (
              <div className="text-sm text-muted-foreground py-4">
                No insights yet. Generate insights to analyze your trading patterns.
              </div>
            ) : (
              insights.map((insight, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-background/50 rounded border border-border">
                  {insight.type === "pattern" ? (
                    <AlertCircle className="w-5 h-5 text-[#FF4C4C] mt-0.5 flex-shrink-0" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-[#00FF94] mt-0.5 flex-shrink-0" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-foreground capitalize">{insight.type}</p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{insight.content}</p>
                  </div>
                </div>
              ))
            )}
          </div>
          {error && <div className="text-xs text-[#FF4C4C] mt-3">{error}</div>}
          <Button
            variant="outline"
            size="sm"
            className="mt-4 bg-transparent"
            onClick={handleGenerateInsights}
            disabled={generating}
          >
            {generating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              "Generate Insights"
            )}
          </Button>
        </div>
      </div>
    </Card>
  )
}
