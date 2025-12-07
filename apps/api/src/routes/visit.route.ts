import { Router } from "express";

import { verifyAuthentication,validateRequest } from "@lib/utils/middlewares";
import { db } from "@/db";
import { config } from "@/config";
import { saveVisit ,getDoctorHistory} from "@/controllers/visit.controller";
import { searchMedicines } from "@/controllers/medicine.controller";


const router:Router = Router();

router.use(verifyAuthentication(db, config.SESSION_SECRET));
router.post("/",  saveVisit);
router.get("/doctor-history", getDoctorHistory);
router.get("/medicines/search", searchMedicines);
export default router;