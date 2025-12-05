import fs from "fs";
import path from "path";
import * as dotenv from "dotenv";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { medicines } from "./schema";
import * as schema from "./schema";

dotenv.config();

// 1. Setup Client
const client = new pg.Client({
  connectionString: process.env.DB_URL,
  ssl: false, // Change to true/object if deploying to Neon/AWS later
});

const db = drizzle(client, { schema });

const BATCH_SIZE = 1000;

// ... (Your Helper functions match exactly what you wrote, they are good) ...
function getMedicineType(label: string = "", name: string = ""): string {
  const text = (label + " " + name).toLowerCase();
  if (text.includes("tablet") || text.includes("strip")) return "Tab";
  if (text.includes("capsule")) return "Cap";
  if (text.includes("syrup") || text.includes("suspension") || text.includes("liquid")) return "Syp";
  if (text.includes("injection") || text.includes("vial")) return "Inj";
  if (text.includes("cream") || text.includes("gel") || text.includes("ointment")) return "Oint";
  return "Other";
}

function getDosage(composition: string = ""): string {
  const match = composition.match(/\(([^)]+)\)/);
  return match ? match[1] ?? "" : "";
}

async function main() {
  console.log("🚀 Connecting to Database...");
  
  // 🔴 FIX 1: You MUST connect before querying
  await client.connect(); 

  console.log("🚀 Starting Medicine Seed...");
  const startTime = Date.now();

  const jsonPath = path.join(__dirname, "./data/indian_medicine_data.json");
  if (!fs.existsSync(jsonPath)) {
    console.error("❌ File not found:", jsonPath);
    process.exit(1);
  }

  const rawData = fs.readFileSync(jsonPath, "utf-8");
  const jsonData = JSON.parse(rawData);

  console.log(`📦 Found ${jsonData.length} records. Processing...`);

  let insertedCount = 0;
  
  for (let i = 0; i < jsonData.length; i += BATCH_SIZE) {
    const chunk = jsonData.slice(i, i + BATCH_SIZE).map((item: any) => {
      let fullGeneric = item.short_composition1 || "";
      if (item.short_composition2 && item.short_composition2.trim() !== "") {
        fullGeneric += ` + ${item.short_composition2.trim()}`;
      }

      return {
        brandName: item.name,
        genericName: fullGeneric || "Unknown Composition",
        manufacturer: item.manufacturer_name || "Unknown",
        defaultType: getMedicineType(item.pack_size_label, item.name),
        defaultDosage: getDosage(item.short_composition1), 
      };
    });

    if (chunk.length > 0) {
      await db.insert(medicines).values(chunk).onConflictDoNothing();
      insertedCount += chunk.length;
      process.stdout.write(`\r✅ Inserted ${insertedCount} / ${jsonData.length} medicines...`);
    }
  }

  const duration = ((Date.now() - startTime) / 1000).toFixed(2);
  console.log(`\n\n🎉 Success! Database populated in ${duration}s.`);

  // 🔴 FIX 2: Close the connection when done, or the script will hang forever
  await client.end();
  
  process.exit(0);
}

main().catch(async (err) => {
  console.error("\n❌ Fatal Error:", err);
  // Ensure we close connection even on error
  await client.end();
  process.exit(1);
});