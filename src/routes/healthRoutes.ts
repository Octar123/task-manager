import { Router } from "express";
import { checkDatabaseConnectionController } from "../controllers/healthController.js";

const router = Router();

router.get("/", checkDatabaseConnectionController);

export default router;