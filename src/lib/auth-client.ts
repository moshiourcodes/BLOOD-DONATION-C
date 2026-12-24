import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";

/**
 * Single Better Auth client for the whole frontend.
 * All auth requests go to the Express backend at NEXT_PUBLIC_AUTH_URL.
 */
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_AUTH_URL || "http://localhost:8080",
  plugins: [
    inferAdditionalFields({
      user: {
        // Only client-submitted additional fields; role/status are server-owned.
        bloodGroup: { type: "string", required: false },
        district: { type: "string", required: false },
        upazila: { type: "string", required: false },
      },
    }),
  ],
});

export const { signIn, signUp, signOut, useSession } = authClient;
