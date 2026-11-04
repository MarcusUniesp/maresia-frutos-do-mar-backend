import { Request, Response } from "express";
import { prisma } from "../prisma/client";

//? GET /api/fotos/unidade/:unidadeId
export const getFotosByUnidadeId = async (req: Request, res: Response) => {
  try {
    const { unidadeId } = req.params;

    const fotos = await prisma.foto.findMany({
      where: { unidadeId: Number(unidadeId) },
      orderBy: { id: "asc" },
    });

    res.status(200).json(fotos);
  } catch (error) {
    console.error("Erro ao buscar fotos:", error);
    res.status(500).json({ error: "Erro interno ao buscar fotos da unidade." });
  }
};
