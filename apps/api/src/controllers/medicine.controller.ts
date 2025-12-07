import { Request, Response } from "express";
import { db } from "../db"; 
import { medicines } from "@lib/database";
import { asc, ilike, or } from "drizzle-orm";
import { AppController, AppError, StatusCodes, catchAsync } from "@lib/utils/errors";

export const searchMedicines:AppController = catchAsync(async (req, res) => {
  const query = req.query.q as string;

  // 1. Validation: Don't search if query is too short (saves database load)
  if (!query ) {
    return res.status(StatusCodes.BAD_REQUEST).json({ data: [] });
  }

  // 2. Search Logic
  // We search in both Brand Name ("Dolo") and Generic Name ("Paracetamol")
  const results = await db
    .select({
      id: medicines.id,
      label: medicines.brandName,      // "Dolo 650"
      value: medicines.brandName,      // Value for the combobox
      type: medicines.defaultType,     // "Tab"
      dosage: medicines.defaultDosage, // "650mg"
      generic: medicines.genericName   // "Paracetamol"
    })
    .from(medicines)
    .where(
      or(
        ilike(medicines.brandName, `%${query}%`), 
        ilike(medicines.genericName, `%${query}%`)
      )
    )
    .orderBy(asc(medicines.id))
    .limit(20); // Limit results to keep it fast

  return res.status(StatusCodes.OK).json(results);
});