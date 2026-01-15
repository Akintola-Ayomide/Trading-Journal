import express from "express"
import { authenticateSession } from "../middleware/auth.js"
import pkg from "@prisma/client";
const { PrismaClient } = pkg;

const prisma = new PrismaClient();


const router = express.Router()

// Get all trades for user
router.get("/", authenticateSession, async (req, res) => {
  try {
    const trades = await prisma.trade.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
    })
    res.json(trades)
  } catch (error) {
    console.error("Get trades error:", error)
    res.status(500).json({ error: "Failed to fetch trades" })
  }
})

// Create new trade
router.post("/", authenticateSession, async (req, res) => {
  try {
    const { asset, entry, exit, type, emotion, notes } = req.body

    if (!asset || entry === undefined || exit === undefined) {
      return res.status(400).json({ error: "Asset, entry, and exit prices required" })
    }

    const entryPrice = Number.parseFloat(entry)
    const exitPrice = Number.parseFloat(exit)
    const profitLoss = type === "long" ? (exitPrice - entryPrice) * 100 : (entryPrice - exitPrice) * 100

    const trade = await prisma.trade.create({
      data: {
        userId: req.user.id,
        asset,
        entry: entryPrice,
        exit: exitPrice,
        type,
        emotion: emotion || null,
        notes: notes || null,
        profitLoss,
      },
    })

    res.status(201).json(trade)
  } catch (error) {
    console.error("Create trade error:", error)
    res.status(500).json({ error: "Failed to create trade" })
  }
})

// Get trade by ID
router.get("/:id", authenticateSession, async (req, res) => {
  try {
    const trade = await prisma.trade.findUnique({
      where: { id: req.params.id },
    })

    if (!trade || trade.userId !== req.user.id) {
      return res.status(404).json({ error: "Trade not found" })
    }

    res.json(trade)
  } catch (error) {
    console.error("Get trade error:", error)
    res.status(500).json({ error: "Failed to fetch trade" })
  }
})

// Update trade
router.put("/:id", authenticateSession, async (req, res) => {
  try {
    const { asset, entry, exit, type, emotion, notes } = req.body

    const existingTrade = await prisma.trade.findUnique({
      where: { id: req.params.id },
    })

    if (!existingTrade || existingTrade.userId !== req.user.id) {
      return res.status(404).json({ error: "Trade not found" })
    }

    const entryPrice = entry ? Number.parseFloat(entry) : existingTrade.entry
    const exitPrice = exit ? Number.parseFloat(exit) : existingTrade.exit
    const tradeType = type || existingTrade.type
    const profitLoss = tradeType === "long" ? (exitPrice - entryPrice) * 100 : (entryPrice - exitPrice) * 100

    const trade = await prisma.trade.update({
      where: { id: req.params.id },
      data: {
        asset: asset || existingTrade.asset,
        entry: entryPrice,
        exit: exitPrice,
        type: tradeType,
        emotion: emotion !== undefined ? emotion : existingTrade.emotion,
        notes: notes !== undefined ? notes : existingTrade.notes,
        profitLoss,
      },
    })

    res.json(trade)
  } catch (error) {
    console.error("Update trade error:", error)
    res.status(500).json({ error: "Failed to update trade" })
  }
})

// Delete trade
router.delete("/:id", authenticateSession, async (req, res) => {
  try {
    const existingTrade = await prisma.trade.findUnique({
      where: { id: req.params.id },
    })

    if (!existingTrade || existingTrade.userId !== req.user.id) {
      return res.status(404).json({ error: "Trade not found" })
    }

    await prisma.trade.delete({
      where: { id: req.params.id },
    })

    res.json({ message: "Trade deleted" })
  } catch (error) {
    console.error("Delete trade error:", error)
    res.status(500).json({ error: "Failed to delete trade" })
  }
})

// Get trade statistics
router.get("/stats/summary", authenticateSession, async (req, res) => {
  try {
    const trades = await prisma.trade.findMany({
      where: { userId: req.user.id },
    })

    const totalTrades = trades.length
    const winningTrades = trades.filter((t) => t.profitLoss > 0).length
    const losingTrades = trades.filter((t) => t.profitLoss < 0).length
    const totalProfitLoss = trades.reduce((sum, t) => sum + (t.profitLoss || 0), 0)
    const winRate = totalTrades > 0 ? ((winningTrades / totalTrades) * 100).toFixed(2) : 0
    const avgWin =
      winningTrades > 0
        ? (
            trades.filter((t) => t.profitLoss > 0).reduce((sum, t) => sum + (t.profitLoss || 0), 0) / winningTrades
          ).toFixed(2)
        : 0
    const avgLoss =
      losingTrades > 0
        ? (
            trades.filter((t) => t.profitLoss < 0).reduce((sum, t) => sum + (t.profitLoss || 0), 0) / losingTrades
          ).toFixed(2)
        : 0

    res.json({
      totalTrades,
      winningTrades,
      losingTrades,
      winRate,
      totalProfitLoss: totalProfitLoss.toFixed(2),
      avgWin,
      avgLoss,
    })
  } catch (error) {
    console.error("Get stats error:", error)
    res.status(500).json({ error: "Failed to fetch statistics" })
  }
})

export default router
