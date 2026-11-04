import { Router } from "express";
import { getFotosByUnidadeId } from "../controllers/foto.controller";

const router = Router();

router.get("/unidade/:unidadeId", getFotosByUnidadeId);

export default router;
