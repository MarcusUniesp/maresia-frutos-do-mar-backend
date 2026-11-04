import { Request, Response } from "express";
import { prisma } from "../prisma/client";

//? GET /api/unidades
export const getAllUnidades = async (req: Request, res: Response) => {
  try {
    const unidades = await prisma.unidade.findMany({
      include: {
        fotos: true, // Traz as fotos junto com a unidade
      },
    });
    res.status(200).json(unidades);
  } catch (error) {
    console.error("Erro ao buscar unidades:", error);
    res.status(500).json({ error: "Erro interno ao buscar unidades." });
  }
};

//? GET /api/unidades/:id
export const getUnidadeById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const unidade = await prisma.unidade.findUnique({
      where: { id: Number(id) },
      include: { fotos: true },
    });

    if (!unidade) {
      return res.status(404).json({ error: "Unidade não encontrada." });
    }

    res.status(200).json(unidade);
  } catch (error) {
    console.error("Erro ao buscar unidade:", error);
    res.status(500).json({ error: "Erro interno ao buscar unidade." });
  }
};
