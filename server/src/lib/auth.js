import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "./prisma.js";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL || "https://traderedge-production.up.railway.app",
  secret: process.env.BETTER_AUTH_SECRET,

  trustedOrigins: [
    process.env.FRONTEND_URL,
    "https://trader-edge-gray.vercel.app",
    "https://traderedge-production.up.railway.app",
    "https://tradersedge.up.railway.app",
    "http://localhost:3000",
  ].filter(Boolean),

  advanced: {
    crossSite: true,
    useCookieCache: false,
  },
  cookies: {
    sessionToken: {
      name: "__Secure-better-auth.session_token",
      options: {
        sameSite: "none",
        secure: true,
        httpOnly: true,
      },
    },
  },
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  appName: "Trader's Edge",

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
});


export default auth;