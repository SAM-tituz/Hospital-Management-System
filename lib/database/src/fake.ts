import bcrypt from "bcrypt";
import * as dotenv from "dotenv";
import { drizzle } from "drizzle-orm/node-postgres";
// import { eq } from "drizzle-orm";
import pg from "pg";
import { users,patients } from "./schema";
import * as schema from "./schema";
import { eq } from "drizzle-orm";

dotenv.config();

const client = new pg.Client({
  connectionString: process.env.DB_URL,
  ssl: false,
});
const db = drizzle(client, { schema });

async function createUsers(password: string) {
  try {
    const data = {
      email: "dr.sharma@hospital.com",
      passwordHash: await bcrypt.hash(password, 12),
      fullName: "Dr. Sharma",
      role: "doctor" as "doctor",
    };

    await db.delete(users).where(eq(users.email, data.email));
    await db.insert(users).values(data);

    // const user = await db.select().from(users).where(eq(users.email, "admin@meistergen.tech"));

    // console.log("User: ", user)
  } catch (error) {
    console.error("❌ Error creating user:", error);
    throw error; // Re-throw to handle in calling function
  }
}
async function createpatient(id:number) {
  try {
    const data = {
      fullName: "patient1",
      phone: "123456789",
      age: 22,
      gender: "M",
    };
    const data2 = {
      fullName: "patient2",
      phone: "123456789",
      age: 22,
      gender: "M",
    };
    if (id===1){
    await db.insert(patients).values(data);
  }
    if (id===2){
    await db.insert(patients).values(data2);
  }

  } catch (error) {
    console.error("❌ Error creating user:", error);
    throw error; // Re-throw to handle in calling function
  }
}
async function fake() {
  await client.connect();
  console.log("🌱 faking database");
  await createUsers("Password@123");
  await createpatient(1);
  await createpatient(2);
  console.log("🎉 faked database");
  await client.end();
  process.exit(0);
}
fake();
