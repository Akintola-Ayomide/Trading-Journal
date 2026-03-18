"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { AlertCircle, TrendingDown, Zap, Loader2 } from "lucide-react"
import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { Button } from "@/components/ui/button"

export default function InsightsPage() {
  const [insights, setInsights] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    fetchInsights()
  }, [])

  const fetchInsights = async () => {
    try {
      setLoading(true)
      const data = await api.insights.getAll()
      setInsights(data)
    } catch (error) {
      console.error("Failed to fetch insights:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateInsights = async () => {
    try {
      setGenerating(true)
      await api.insights.generate()
      await fetchInsights()
    } catch (error) {
      console.error("Failed to generate insights:", error)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">AI Insights</h1>
              <p className="text-muted-foreground mt-1">Detailed analysis and patterns from your trading</p>
            </div>
            <Button onClick={handleGenerateInsights} disabled={generating}>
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

          {loading ? (
            <div className="text-center text-muted-foreground py-12">Loading insights...</div>
          ) : insights.length === 0 ? (
            <div className="text-center text-muted-foreground py-12">
              No insights yet. Log some trades and generate insights to get started!
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {insights.map((insight, idx) => (
                <Card key={idx} className="bg-card border border-border p-6">
                  <div className="flex items-start gap-4">
                    {insight.type === "pattern" ? (
                      <AlertCircle className="w-6 h-6 text-[#FF4C4C] mt-1 flex-shrink-0" />
                    ) : insight.type === "emotion_analysis" ? (
                      <TrendingDown className="w-6 h-6 text-[#00FF94] mt-1 flex-shrink-0" />
                    ) : (
                      <Zap className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2 capitalize">
                        {insight.type.replace(/_/g, " ")}
                      </h3>
                      <p className="text-sm text-muted-foreground">{insight.content}</p>
                      <p className="text-xs text-muted-foreground mt-3">
                        {new Date(insight.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  )
}
