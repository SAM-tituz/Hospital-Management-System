import bcrypt from "bcrypt";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { config } from "@/config";
import { db } from "@/db";
import { users } from "@lib/database";
import {
  type AppController,
  AppError,
  StatusCodes,
  catchAsync,
} from "@lib/utils/errors";
import { encrypt } from "@lib/utils/helpers";
import type { SessionData } from "@lib/utils/types";

export const signInSchema = z.object({
  body: z.object({
    email: z.string(),
    password: z.string(),
  }),
});
// SIGN IN
export const signIn: AppController = catchAsync(async (req, res) => {
  const { email, password } = req.body as z.infer<typeof signInSchema>["body"];
  const user = await db.query.users.findFirst({
    where: eq(users.email, email),
  });
  if (!user)
    throw new AppError("Invaild email or password", StatusCodes.BAD_REQUEST);

  const isPasswordVaild = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordVaild)
    throw new AppError("Invalid email or password", StatusCodes.BAD_REQUEST);

  const payload = {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
  };

  const session = await encrypt(payload as SessionData, config.SESSION_SECRET);

  return res.status(StatusCodes.OK).json({
    message: "Logged in successfully",
    data: { session },
  });
});

// SIGN UP
export const signUpSchema = z.object({
  body: z.object({
    fullName: z.string(),
    email: z.string(),
    phone: z.string().min(10, "Phone number required").optional(),
    role: z.enum(["admin", "doctor", "receptionist", "patient"]),
    licenseNumber: z.string().optional(),
    specialization: z.string().optional(),
    password: z
      .string()
      .min(8)
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*(\W|_)).+$/,
        "Password must include uppercase, lowercase, number, and special character"
      ),
  }),
});

export const signUp: AppController = catchAsync(async (req, res) => {
  const {
    email,
    password,
    licenseNumber,
    specialization,
    fullName,
    role,
    phone,
  } = req.body;
  const existing = await db.query.users.findFirst({
    where: eq(users.email, email),
  });
  if (existing)
    throw new AppError("Email is already exist", StatusCodes.CONFLICT);

  const user = await db
    .insert(users)
    .values({
      fullName: fullName,
      email: email,
      passwordHash: await bcrypt.hash(password, 12),
      role: role,
      licenseNumber: role === "doctor" ? licenseNumber : null,
      specialization: role === "doctor" ? specialization : null,
      phone: phone,
    })
    .returning()
    .then((res) => res[0] ?? null);
  return res.status(StatusCodes.OK).json({
    message: "Signed up successfully",
    // testing (remove in production)----
    data: { user },
    // ------
  });
});
