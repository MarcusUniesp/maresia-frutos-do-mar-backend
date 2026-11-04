import { Request, Response } from "express";
import { prisma } from "../prisma/client";

//? GET /api/redes-sociais
export const getAllRedesSociais = async (req: Request, res: Response) => {
  try {
    const redes = await prisma.redeSocial.findMany({
      orderBy: { nome: "asc" },
    });
    res.status(200).json(redes);
  } catch (error) {
    console.error("Erro ao buscar redes sociais:", error);
    res.status(500).json({ error: "Erro interno ao buscar redes sociais." });
  }
};
