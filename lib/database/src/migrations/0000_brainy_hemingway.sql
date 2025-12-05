CREATE TYPE "public"."role" AS ENUM('admin', 'doctor', 'receptionist', 'patient');--> statement-breakpoint
CREATE TABLE "users" (
	"id" varchar(30) PRIMARY KEY NOT NULL,
	"email" varchar(255) NOT NULL,
	"password_hash" text NOT NULL,
	"full_name" text NOT NULL,
	"role" "role" DEFAULT 'patient' NOT NULL,
	"phone" text,
	"specialization" text,
	"license_number" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "prescriptions" (
	"id" varchar(30) PRIMARY KEY NOT NULL,
	"visit_id" text NOT NULL,
	"data" jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "visits" (
	"id" varchar(30) PRIMARY KEY NOT NULL,
	"patient_id" bigint NOT NULL,
	"doctor_id" text NOT NULL,
	"bp" text,
	"heart_rate" text,
	"weight" text,
	"observations" text,
	"diagnosis" text,
	"follow_up_date" date,
	"visit_date" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "medicines" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"brand_name" text NOT NULL,
	"generic_name" text NOT NULL,
	"manufacturer" text,
	"default_type" text,
	"default_dosage" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "patients" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"full_name" text NOT NULL,
	"phone" text NOT NULL,
	"age" integer NOT NULL,
	"gender" text NOT NULL,
	"blood_group" text,
	"address" jsonb,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "prescriptions" ADD CONSTRAINT "prescriptions_visit_id_visits_id_fk" FOREIGN KEY ("visit_id") REFERENCES "public"."visits"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "brand_idx" ON "medicines" USING btree ("brand_name");--> statement-breakpoint
CREATE INDEX "generic_idx" ON "medicines" USING btree ("generic_name");