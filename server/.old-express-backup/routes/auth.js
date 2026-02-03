import express from "express"
import { toNodeHandler } from "better-auth/node"
import auth from "../lib/auth.js"

const router = express.Router()

// BetterAuth provides built-in endpoints, handled via toNodeHandler for Express
router.all("*", toNodeHandler(auth))

export default router
