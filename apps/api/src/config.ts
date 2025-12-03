import path from "node:path";
import * as dotenv from "dotenv";

dotenv.config({
  path: path.join(__dirname, "../.env"),
});

export const config = {
  VERSION: "v1",
  PORT: process.env.PORT || 3000,
  SESSION_SECRET: process.env.SESSION_SECRET || "",
  DB_URL: process.env.DB_URL || "",
  API_KEY: process.env.API_KEY || "",
  WHITELIST: [
    // DEV
    "http://localhost:3000",
    // PROD
    // "https://swasthya.com",
  ],
};
