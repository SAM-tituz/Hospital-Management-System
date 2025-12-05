import {
  pgTable,
  varchar,
  text,
  timestamp,
  integer,
  jsonb,
  bigserial,
  index
} from "drizzle-orm/pg-core";
// 1. Patients Table: The Identity (Linked to QR Code)
export const patients = pgTable("patients", {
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
export const medicines = pgTable("medicines", {
  id: bigserial("id", { mode: "number" }).primaryKey(), 
  
  brandName: text("brand_name").notNull(),     
  genericName: text("generic_name").notNull(), 
  manufacturer: text("manufacturer"),          
  
  defaultType: text("default_type"),           
  defaultDosage: text("default_dosage"),       
  
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("brand_idx").on(table.brandName),
  index("generic_idx").on(table.genericName),
]);
export type Patients = typeof patients.$inferSelect;
export type Medicines =typeof  medicines.$inferSelect
