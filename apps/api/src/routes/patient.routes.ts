import { Router } from "express";
import { createPatient,patientSchema,searchPatients } from "@/controllers/patient.controller";
import { verifyAuthentication,validateRequest } from "@lib/utils/middlewares";
import { db } from "@/db";
import { config } from "@/config";


const router:Router = Router();

router.post("/", validateRequest(patientSchema), createPatient);
router.get("/search", searchPatients);
// router.get("/medicines/search", searchMedicines);
router.use(verifyAuthentication(db, config.SESSION_SECRET));
export default router;

