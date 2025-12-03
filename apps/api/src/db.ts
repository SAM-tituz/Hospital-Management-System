import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";

import * as schema from "@lib/database";

import { config } from "@/config";
if (!config.DB_URL) {
  console.error("❌ FATAL: DB_URL is missing in .env config!");
  process.exit(1);
}
export const db: NodePgDatabase<typeof schema> = drizzle(config.DB_URL, {
  schema,
});
