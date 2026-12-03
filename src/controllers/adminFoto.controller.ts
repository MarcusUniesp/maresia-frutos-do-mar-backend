import { Response } from "express";
import { prisma } from "../prisma/client";
import { AuthRequest } from "../middlewares/auth.middleware";

// POST /api/admin/fotos
export const createFoto = async (req: AuthRequest, res: Response) => {
  try {
    const { url, legenda, unidadeId } = req.body;

    if (!url || !unidadeId) {
      return res
        .status(400)
        .json({ error: "URL e ID da unidade são obrigatórios." });
    }

    const foto = await prisma.foto.create({
      data: {
        url,
        legenda: legenda || null,
        unidadeId: Number(unidadeId),
      },
    });

    res.status(201).json(foto);
  } catch (error) {
    console.error("Erro ao criar foto:", error);
    res.status(500).json({ error: "Erro interno ao criar foto." });
  }
};

// DELETE /api/admin/fotos/:id
export const deleteFoto = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.foto.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Foto removida com sucesso." });
  } catch (error) {
    console.error("Erro ao remover foto:", error);
    res.status(500).json({ error: "Erro interno ao remover foto." });
  }
};
