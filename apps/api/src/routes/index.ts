import { Router } from "express";
import AuthRouter from "./auth.route";
import  CreatePatients  from "./patient.routes";
import PatientVisits from "./visit.route"
const router: Router = Router();
router.use("/auth", AuthRouter);
router.use("/patient",CreatePatients)
router.use("/visit",PatientVisits)
export default router;
