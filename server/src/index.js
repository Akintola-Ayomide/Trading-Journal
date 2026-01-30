import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import helmet from "helmet"
import morgan from "morgan"
import authRoutes from "./routes/auth.js"
import tradeRoutes from "./routes/trades.js"
import insightRoutes from "./routes/insights.js"
import { errorHandler } from "./middleware/errorHandler.js"

dotenv.config()

app.set("trust proxy", 1);

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(helmet())
app.use(morgan("dev"))
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "https://trader-edge-gray.vercel.app",
    credentials: true,
  }),
)
app.use(express.json())

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/trades", tradeRoutes)
app.use("/api/insights", insightRoutes)

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" })
})

// Error Handler
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
