import express from "express"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"
import { authenticateSession } from "../middleware/auth.js"
import prisma from "../lib/prisma.js"


const router = express.Router()

// Get all insights for user
router.get("/", authenticateSession, async (req, res) => {
  try {
    const insights = await prisma.insight.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
    })
    res.json(insights)
  } catch (error) {
    console.error("Get insights error:", error)
    res.status(500).json({ error: "Failed to fetch insights" })
  }
})

// Generate AI insights from trades
router.post("/generate", authenticateSession, async (req, res) => {
  try {
    const trades = await prisma.trade.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
      take: 20,
    })

    if (trades.length === 0) {
      return res.status(400).json({ error: "No trades found to analyze" })
    }

    const tradesSummary = trades
      .map(
        (t) =>
          `${t.asset} ${t.type}: Entry ${t.entry}, Exit ${t.exit}, P/L: ${t.profitLoss}, Emotion: ${t.emotion || "N/A"}`,
      )
      .join("\n")

    // Generate pattern analysis
    const patternPrompt = `Analyze these trading records and identify patterns:\n${tradesSummary}\n\nProvide 2-3 specific patterns you notice.`

    const { text: patterns } = await generateText({
      model: openai("gpt-4o-mini"),
      prompt: patternPrompt,
    })

    // Generate emotion analysis
    const emotionPrompt = `Based on these trades with emotional tags, what emotional patterns are affecting performance?\n${tradesSummary}\n\nAnalyze the correlation between emotions and results.`

    const { text: emotionAnalysis } = await generateText({
      model: openai("gpt-4o-mini"),
      prompt: emotionPrompt,
    })

    // Generate recommendations
    const recommendationPrompt = `As a trading coach, what are your top 3 recommendations for improvement based on these trades?\n${tradesSummary}\n\nBe specific and actionable.`

    const { text: recommendations } = await generateText({
      model: openai("gpt-4o-mini"),
      prompt: recommendationPrompt,
    })

    // Save insights to database
    const patternInsight = await prisma.insight.create({
      data: {
        userId: req.user.id,
        type: "pattern",
        content: patterns,
      },
    })

    const emotionInsight = await prisma.insight.create({
      data: {
        userId: req.user.id,
        type: "emotion_analysis",
        content: emotionAnalysis,
      },
    })

    const recommendationInsight = await prisma.insight.create({
      data: {
        userId: req.user.id,
        type: "recommendation",
        content: recommendations,
      },
    })

    res.status(201).json({
      patterns: patternInsight,
      emotionAnalysis: emotionInsight,
      recommendations: recommendationInsight,
    })
  } catch (error) {
    console.error("Generate insights error:", error)

    // Handle OpenAI specific Quota/Billing errors
    if (error.responseBody?.includes("insufficient_quota") || error.message?.includes("quota")) {
      return res.status(402).json({
        error: "AI service quota exceeded. Please check your OpenAI billing plan."
      })
    }

    res.status(500).json({ error: "Failed to generate insights" })
  }
})

export default router
