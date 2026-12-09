//this is where better auth configuration is done and its cli matches here

import { pool } from "./db.js";

import { betterAuth } from "better-auth";

//initialise better auth
export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  database: pool,

  trustedOrigins: [process.env.CLIENT_ORIGIN || "http://localhost:3000"],
});
