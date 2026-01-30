import { betterAuth } from "better-auth"
import { prismaAdapter } from "better-auth/adapters/prisma"
import prisma from "./prisma.js"

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  trustedOrigins: [process.env.process.env.FRONTEND_URL],
  cookies: {
    sessionToken: {
      sameSite: "none",
      secure: true,
    },
  appName: "Trader's Edge",
  user: {
    additionalFields: {
      // No additional fields needed beyond what BetterAuth provides
    },
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
  plugins: [],
})

export default auth
