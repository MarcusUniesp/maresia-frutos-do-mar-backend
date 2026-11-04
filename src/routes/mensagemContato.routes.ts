import { Router } from "express";
import { createMensagemContato } from "../controllers/mensagemContato.controller";

const router = Router();

router.post("/", createMensagemContato);

export default router;
