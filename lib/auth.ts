import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./db";
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
    emailAndPassword: { 
        enabled: true, 
      }, 
      socialProviders: { 
        google: { 
          clientId: process.env.GOOGLE_CLIENT_ID as string, 
          clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
        }, 
      },
      session: {
        cookieCache: {
            enabled: true,
            maxAge: 60 * 60 * 24 * 1, // 1 day
        },
      },
      plugins: [
        nextCookies(),
      ],
    database: drizzleAdapter(db, {
        provider: "pg",
    }),
});