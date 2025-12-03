import { Router } from "express";

import { config } from "@/config";
import {
  signIn,
  signInSchema,
  signUp,
  signUpSchema
 
} from "@/controllers/auth.controller";
import { db } from "@/db";
import { validateRequest, verifyAuthentication } from "@lib/utils/middlewares";

const router: Router = Router();
router.post("/sign-in", validateRequest(signInSchema), signIn);
router.post("/sign-up",validateRequest(signUpSchema),signUp)
router.use(verifyAuthentication(db, config.SESSION_SECRET));

export default router;
