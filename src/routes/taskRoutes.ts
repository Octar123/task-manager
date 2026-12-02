import { Router } from "express";
import { createTaskController, deleteSingleTaskController, getAllTaskController, getSingleTaskController, patchSingleTaskController } from "../controllers/taskController.js";

const router = Router();

router.get("/", getAllTaskController);
router.get("/:id", getSingleTaskController);

router.post("/", createTaskController);

router.patch("/:id", patchSingleTaskController);

router.delete("/:id", deleteSingleTaskController);

export default router;