import { Router } from "express";
import { checkHealthController } from "../controllers/healthController.js";

const router = Router();

router.get("/", checkHealthController);

export default router;