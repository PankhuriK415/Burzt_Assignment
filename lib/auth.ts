import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  // Since we want only one admin and no public signup
  // We will handle the check in the signup logic (which we won't expose)
  // or use a plugin to restrict registration.
  
  // Custom user fields if needed
  user: {
    additionalFields: {
      username: {
        type: "string",
        required: true,
        defaultValue: "",
      },
    }
  }
});
