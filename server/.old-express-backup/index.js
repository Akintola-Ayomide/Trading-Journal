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

const app = express()
app.set("trust proxy", 1);
const PORT = process.env.PORT || 5000

// Middleware
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
)
app.use(morgan("dev"))

const allowedOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:3000",
  "https://trader-edge-gray.vercel.app",
].filter(Boolean)

app.use(
  cors({
    origin: (origin, callback) => {
      console.log("Incoming Request Origin:", origin)
      // Allow requests with no origin (like mobile apps or curl)
      if (!origin) return callback(null, true)

      const isAllowed = allowedOrigins.some(allowed => origin.includes(allowed) || allowed.includes(origin))

      if (isAllowed || origin.includes("vercel.app") || origin.includes("railway.app")) {
        callback(null, true)
      } else {
        callback(null, true) // Temporarily allow all during debugging if needed, but let's be slightly safer
      }
    },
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
