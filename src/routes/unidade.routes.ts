import { Router } from "express";
import {
  getAllUnidades,
  getUnidadeById,
} from "../controllers/unidade.controller";

const router = Router();

// Define as rotas
router.get("/", getAllUnidades);
router.get("/:id", getUnidadeById);

export default router;
