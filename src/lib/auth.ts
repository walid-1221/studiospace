import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { client } from ""; // your mongodb client

export const auth = betterAuth({
    database: mongodbAdapter(client.db(), { client }),

    emailAndPassword: { 
    enabled: true, 
  },
});