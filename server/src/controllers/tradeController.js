import prisma from "../lib/prisma.js"
import { createTradeSchema, updateTradeSchema } from "../validators/tradeValidator.js"

export const getTrades = async (req, res, next) => {
    try {
        const trades = await prisma.trade.findMany({
            where: { userId: req.user.id },
            orderBy: { createdAt: "desc" },
        })
        res.json(trades)
    } catch (error) {
        next(error)
    }
}

export const createTrade = async (req, res, next) => {
    try {
        const validatedData = createTradeSchema.parse(req.body)

        const profitLoss =
            validatedData.type === "long"
                ? (validatedData.exit - validatedData.entry) * 100
                : (validatedData.entry - validatedData.exit) * 100

        const trade = await prisma.trade.create({
            data: {
                userId: req.user.id,
                ...validatedData,
                profitLoss,
            },
        })

        res.status(201).json(trade)
    } catch (error) {
        if (error.name === "ZodError") {
            return res.status(400).json({ error: error.errors })
        }
        next(error)
    }
}

export const getTrade = async (req, res, next) => {
    try {
        const trade = await prisma.trade.findUnique({
            where: { id: req.params.id },
        })

        if (!trade || trade.userId !== req.user.id) {
            const error = new Error("Trade not found")
            error.statusCode = 404
            throw error
        }

        res.json(trade)
    } catch (error) {
        next(error)
    }
}

export const updateTrade = async (req, res, next) => {
    try {
        const existingTrade = await prisma.trade.findUnique({
            where: { id: req.params.id },
        })

        if (!existingTrade || existingTrade.userId !== req.user.id) {
            const error = new Error("Trade not found")
            error.statusCode = 404
            throw error
        }

        const validatedData = updateTradeSchema.parse(req.body)

        // Calculate new P/L if prices changed
        let profitLoss = existingTrade.profitLoss
        if (validatedData.entry || validatedData.exit || validatedData.type) {
            const entry = validatedData.entry || existingTrade.entry
            const exit = validatedData.exit || existingTrade.exit
            const type = validatedData.type || existingTrade.type

            profitLoss = type === "long" ? (exit - entry) * 100 : (entry - exit) * 100
        }

        const trade = await prisma.trade.update({
            where: { id: req.params.id },
            data: {
                ...validatedData,
                profitLoss,
            },
        })

        res.json(trade)
    } catch (error) {
        if (error.name === "ZodError") {
            return res.status(400).json({ error: error.errors })
        }
        next(error)
    }
}

export const deleteTrade = async (req, res, next) => {
    try {
        const existingTrade = await prisma.trade.findUnique({
            where: { id: req.params.id },
        })

        if (!existingTrade || existingTrade.userId !== req.user.id) {
            const error = new Error("Trade not found")
            error.statusCode = 404
            throw error
        }

        await prisma.trade.delete({
            where: { id: req.params.id },
        })

        res.json({ message: "Trade deleted" })
    } catch (error) {
        next(error)
    }
}

export const getTradeStats = async (req, res, next) => {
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
        next(error)
    }
}
