import { Request, Response } from "express";
import { db } from "@/db"; 
import { visits,prescriptions } from "@lib/database"; 
import { AppError, StatusCodes, catchAsync } from "@lib/utils/errors";
import { and, desc, eq } from "drizzle-orm";

export const saveVisit = catchAsync(async (req: Request, res: Response) => {
  // 1. Get Doctor ID (Ensure middleware populates this)
  const doctorId = (req as any).user?.id; 

  if (!doctorId) throw new AppError("Unauthorized Doctor", StatusCodes.UNAUTHORIZED);

  const { patientId, vitals, diagnosis, observations, followUpDate, medicines } = req.body;

  // 2. Transaction
  await db.transaction(async (tx) => {
      
      // A. Insert Visit
      const [newVisit] = await tx.insert(visits).values({
        doctorId, 
        patientId: Number(patientId),
        bp: vitals?.bp,
        weight: vitals?.weight,
        heartRate: vitals?.heartRate,
        diagnosis,
        observations,
        followUpDate: followUpDate ? new Date(followUpDate).toISOString() : null
      }).returning();

      if (!newVisit) {
        throw new AppError("Failed to create visit", StatusCodes.INTERNAL_SERVER_ERROR);
      }

      // B. Insert Prescriptions (As JSON)
      if (medicines && medicines.length > 0) {
        
        // Clean Data Structure
        const formattedMeds = medicines.map((med: any) => ({
           type: med.type,
           name: med.name,
           dosage: med.dosage,
           frequency: med.frequency,
           timing: med.timing,
           duration: med.duration,
           quantity: med.quantity
        }));

        await tx.insert(prescriptions).values({
          visitId: newVisit.id,
          // 🚀 FIX: Pass the object directly. Drizzle stringifies it for you.
          data: formattedMeds 
        });
      }
  });

  return res.status(StatusCodes.CREATED).json({ 
    message: "Visit & Prescriptions saved successfully" 
  });
});

export const getDoctorHistory = catchAsync(async (req: Request, res: Response) => {
  // 1. Get Logged-in Doctor ID
  const doctorId = (req as any).user?.id;
  
  // 2. Get Patient ID from Query Params (?patientId=123)
  const { patientId } = req.query;

  if (!patientId) {
    throw new AppError("Patient ID is required", StatusCodes.BAD_REQUEST);
  }

  // 3. Query: Visits + Prescriptions
  // We use leftJoin because a visit might exist without a prescription (rare, but possible)
  const history = await db
    .select({
      visit: visits,
      prescription: prescriptions.data, // Select just the JSON data column
    })
    .from(visits)
    .leftJoin(prescriptions, eq(visits.id, prescriptions.visitId))
    .where(
      and(
        eq(visits.patientId, Number(patientId)), // Ensure type matches schema (BigInt/Number)
        eq(visits.doctorId, doctorId)            // 🔒 SECURITY: Only show this doctor's history
      )
    )
    .orderBy(desc(visits.visitDate));

  // 4. Format Data (Merge into clean objects)
  const formattedData = history.map((row) => ({
    ...row.visit,
    // If prescription exists, parse/use it, otherwise return empty array
    medicines: row.prescription ? row.prescription : [],
  }));

  return res.status(StatusCodes.OK).json({
    message: "History fetched successfully",
    data: formattedData,
  });
});