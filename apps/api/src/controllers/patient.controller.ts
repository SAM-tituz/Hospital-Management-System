import { and, eq, or, ilike } from "drizzle-orm";
import { z } from "zod";
import type { Request, Response } from "express";
import { db } from "@/db";
import { patients } from "@lib/database";
import {
  type AppController,
  AppError,
  StatusCodes,
  catchAsync,
} from "@lib/utils/errors";

// 1. CREATE PATIENT (Walk-in Registration)

export const patientSchema = z.object({
  body: z.object({
    fullName: z.string(),
    phone: z.string(),
    age: z.number(),
    gender: z.string(),
    bloodGroup: z.string().optional(),
    address: z
      .object({
        line1: z.string(),
        line2: z.string().optional(),
        city: z.string(),
        state: z.string().optional(),
        country: z.string(),
        zip: z.string().optional(),
      })
      .optional(),
  }),
});

export const createPatient: AppController = catchAsync(async (req, res) => {
  const { fullName, phone, age, gender, bloodGroup, address } =
    req.body as z.infer<typeof patientSchema>["body"];
  const existing = await db.query.patients.findFirst({
    where: and(eq(patients.fullName, fullName), eq(patients.phone, phone)),
  });
  if (existing)
    throw new AppError("patient is already exist", StatusCodes.CONFLICT);

  const newPatient = await db
    .insert(patients)
    .values({
      fullName: fullName,
      phone: phone,
      age: age,
      gender: gender,
      bloodGroup: bloodGroup,
      address: address,
    })
    .returning()
    .then((res) => res[0] ?? null);
  return res.status(StatusCodes.CREATED).json({
    message: "new patient created successfully",
    data: {
      newPatient: newPatient,
    },
    
  });
});

export const searchPatients: AppController = catchAsync(
  async (req: Request, res: Response) => {
 
    const {  name, phone } = req.query;
    const {  id } = req.query;
// 1. Validate: At least one parameter is required
    if (!id && !name && !phone) {
        throw new AppError("Provide 'id', 'name', or 'phone'", StatusCodes.BAD_REQUEST);
    }

    // 2. STRICT VALIDATION: Do not allow ID mixed with Name or Phone
    if (id && (name || phone)) {
        throw new AppError("Invalid Search: Cannot search by 'ID' and 'Name/Phone' at the same time. Please use only ID or only Name/Phone.", StatusCodes.BAD_REQUEST);
    }

    let searchCondition;

    // --- LOGIC FLOW ---

    if (id) {
        // SCENARIO A: ID Search (Strict)
        const parsedId = parseInt(id as string);
        if (isNaN(parsedId)) {
            throw new AppError("ID must be a number", StatusCodes.BAD_REQUEST);
        }
        searchCondition = eq(patients.id, parsedId);
    } 
    
    else if (name && phone) {
        // SCENARIO B: Combined Search
        searchCondition = and(
            ilike(patients.fullName, `%${name}%`),
            ilike(patients.phone, `%${phone}%`)
        );
    } 
    
    else if (name) {
        // SCENARIO C: Only Name
        searchCondition = ilike(patients.fullName, `%${name}%`);
    } 
    
    else if (phone) {
        // SCENARIO D: Only Phone
        searchCondition = ilike(patients.phone, `%${phone}%`);
    }

    // 3. Execute Query
    const results = await db
        .select()
        .from(patients)
        .where(searchCondition)
        .limit(5);

    // 4. CHECK RESULT: If empty, throw error or return specific message
    if (results.length === 0) {
        // You can use 404 (Not Found) or 200 with a message. 404 is semantically correct.
        return res.status(StatusCodes.OK).json({
            message: "No result found",
            data: { patient: [] }
        });
        // OR if you prefer it to be an error:
        // throw new AppError("No patient found matching your criteria", StatusCodes.NOT_FOUND);
    }
    

    return res.status(StatusCodes.OK).json({
      message: "search result data",
      data: { patient: results },
    });
  }
);
