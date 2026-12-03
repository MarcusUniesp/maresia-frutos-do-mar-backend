import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  getAllUnidades,
  createUnidade,
  updateUnidade,
  deleteUnidade,
} from "../controllers/adminUnidade.controller";

const router = Router();

// Middleware de autenticação
router.use(authMiddleware);

router.get("/", getAllUnidades);
router.post("/", createUnidade);
router.put("/:id", updateUnidade);
router.delete("/:id", deleteUnidade);

export default router;
