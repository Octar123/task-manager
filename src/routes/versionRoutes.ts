import { Router } from "express";
import { versionController } from "../controllers/versionController.js";

const router = Router();

router.get("/", versionController);

export default router;