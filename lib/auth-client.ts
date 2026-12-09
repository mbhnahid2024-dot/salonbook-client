import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins";

// No baseURL needed: /api/auth is proxied through this same site.
export const authClient = createAuthClient({
  plugins: [
    jwtClient(),
    inferAdditionalFields({
      user: {
        // Read-only on the client: the server controls these.
        role: { type: "string", required: false, input: false },
        isBlocked: { type: "boolean", required: false, input: false },
        phone: { type: "string", required: false },
      },
    }),
  ],
});

export const { signIn, signUp, signOut, useSession } = authClient;
