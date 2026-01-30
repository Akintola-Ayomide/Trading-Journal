import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "./prisma.js";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  trustedOrigins: [process.env.FRONTEND_URL],

  cookies: {
    session: {
      name: "__Secure-better-auth.session_token",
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