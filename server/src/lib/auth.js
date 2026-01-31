import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "./prisma.js";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  trustedOrigins: [
    process.env.FRONTEND_URL,
    "http://localhost:3000",
    "https://trader-edge-gray.vercel.app",
  ].filter(Boolean),

  advanced: {
    crossSite: true,
    useCookieCache: false,
  },
  cookies: {
    session: {
      options: {
        sameSite: "none",
        secure: true,
      },
    },
    sessionToken: {
      options: {
        sameSite: "none",
        secure: true,
      },
    },
    csrfToken: {
      options: {
        sameSite: "none",
        secure: true,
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