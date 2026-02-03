import auth from "../lib/auth.js"

export async function authenticateSession(req, res, next) {
  try {
    // Get session from cookies
    const session = await auth.api.getSession({ headers: req.headers })

    if (!session || !session.user) {
      return res.status(401).json({ error: "Unauthorized" })
    }

    req.user = session.user
    req.session = session.session
    next()
  } catch (error) {
    console.error("Auth error:", error)
    res.status(401).json({ error: "Unauthorized" })
  }
}
