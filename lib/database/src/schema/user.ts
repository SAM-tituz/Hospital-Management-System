import { pgTable, varchar, text, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { generateId } from "../utils";
// 1. Roles Enum: Strict security
export const roleEnum = pgEnum("role", [
  "admin",
  "doctor",
  "receptionist",
  "patient",
]);

// 2. Users Table: Central staff directory
export const users = pgTable("users", {
  id: varchar("id", { length: 30 })
    .$defaultFn(() => generateId())
    .primaryKey(),
  // Login Credentials
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),

  // Personal Details
  fullName: text("full_name").notNull(),
  role: roleEnum("role").default("patient").notNull(),
  phone: text("phone"),

  // Doctor Specific Fields (For A4 Printout)
  specialization: text("specialization"), // e.g. "Cardiologist"
  licenseNumber: text("license_number"), // e.g. "MMC-2025-XXXX"

  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
export type User = typeof users.$inferSelect;