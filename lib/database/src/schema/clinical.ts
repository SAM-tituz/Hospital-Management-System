import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  date,
  jsonb,
  bigint
} from "drizzle-orm/pg-core";
import { generateNumericId } from "../utils";

// 1. Visits Table: The Comparison View
export const visits = pgTable("visits", {
  id: varchar("id", { length: 30 })
    .$defaultFn(() => generateNumericId())
    .primaryKey(),

  // LOGICAL LINKS (No Foreign Keys across services)
  patientId: bigint("patient_id", { mode: "number" }).notNull(),
  doctorId: text("doctor_id").notNull(), // Used to filter "My History"

  // A. Vitals (For Comparison)
  bp: text("bp"), // "120/80"
  heartRate: text("heart_rate"), // "72 bpm"
  weight: text("weight"), // "70 kg"

  // B. Diagnosis & Notes
  observations: text("observations"), // "Body heat, runny nose"
  diagnosis: text("diagnosis"), // "Viral Fever"

  // C. Follow Up
  followUpDate: date("follow_up_date"), // "2025-11-28"

  visitDate: timestamp("visit_date").defaultNow(),
});

// 2. Prescriptions Table: The A4 Printout Data
export const prescriptions = pgTable("prescriptions", {
  id: varchar("id", { length: 30 })
    .$defaultFn(() => generateNumericId())
    .primaryKey(),

  // Strict Link: Both tables are in the same 'clinical_db'
  visitId: text("visit_id")
    .notNull()
    .references(() => visits.id),

  // Medicine Details
  data: jsonb("data").notNull(),
  // type: text("type").notNull(), // "Tab", "Cap", "Syp"
  // medicineName: text("medicine_name").notNull(),
  // dosage: text("dosage").notNull(), // "650mg"

  // // Instructions
  // frequency: text("frequency").notNull(), // "1-0-1"
  // timing: text("timing").notNull(), // "After Food"
  // duration: text("duration").notNull(), // "5 Days"
  // quantity: text("quantity").notNull(), // "10 Tabs"
});
export type Prescriptions = typeof prescriptions.$inferSelect;
export type Visits = typeof visits.$inferSelect;
