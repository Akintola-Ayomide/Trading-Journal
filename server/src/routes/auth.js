import express from "express"
import auth from "../lib/auth.js"

const router = express.Router()

// BetterAuth provides built-in endpoints at /auth/*
// Register, login, logout, and session management are handled by BetterAuth
// These routes proxy to BetterAuth's handler

router.all(/.*/, async (req, res) => {
  // Proxy all auth requests to BetterAuth
  return auth.handler(req, res)
})

export default router
