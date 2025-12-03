import {
  pgTable,
  varchar,
  text,
  timestamp,
  integer,
  jsonb,
  bigserial
} from "drizzle-orm/pg-core";
import { generateNumericId } from "../utils";
// 1. Patients Table: The Identity (Linked to QR Code)
export const patients = pgTable("patients", {
  // id: varchar("id", { length: 30 })
  //   .$defaultFn(() => generateNumericId())
  //   .primaryKey(), // The ID inside the QR Code
  id: bigserial("id", { mode: "number" }).primaryKey(),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(), // Searchable by phone

  age: integer("age").notNull(),
  gender: text("gender").notNull(), // "Male", "Female", "Other"
  bloodGroup: text("blood_group"),
  address: jsonb("address"),

  createdAt: timestamp("created_at").defaultNow(),
});

// // 2. Medicines Master Inventory: The Search Bar Data
// export const medicines = pgTable("medicines", {
//   id: uuid("id").defaultRandom().primaryKey(),

//   brandName: text("brand_name").notNull(),     // "Dolo 650"
//   genericName: text("generic_name").notNull(), // "Paracetamol IP"
//   manufacturer: text("manufacturer"),          // "Micro Labs"

//   // Auto-fill Helpers
//   defaultType: text("default_type"),           // "Tab"
//   defaultDosage: text("default_dosage"),       // "650mg"
// }, (table) => {
//   return {
//     // Indexes make the search bar instant (0.01ms)
//     brandIdx: index("brand_idx").on(table.brandName),
//     genericIdx: index("generic_idx").on(table.genericName),
//   };
// });
export type Patients = typeof patients.$inferSelect;
