import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { createFoto, deleteFoto } from "../controllers/adminFoto.controller";

const router = Router();

router.use(authMiddleware);

router.post("/", createFoto);
router.delete("/:id", deleteFoto);

export default router;
