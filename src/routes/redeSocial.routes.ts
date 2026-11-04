import { Router } from "express";
import { getAllRedesSociais } from "../controllers/redeSocial.controller";

const router = Router();

router.get("/", getAllRedesSociais);

export default router;
