import express from "express"
import { authenticateSession } from "../middleware/auth.js"
import {
  getTrades,
  createTrade,
  getTrade,
  updateTrade,
  deleteTrade,
  getTradeStats,
} from "../controllers/tradeController.js"

const router = express.Router()

router.use(authenticateSession)

router.get("/", getTrades)
router.post("/", createTrade)
router.get("/stats/summary", getTradeStats)
router.get("/:id", getTrade)
router.put("/:id", updateTrade)
router.delete("/:id", deleteTrade)

export default router
