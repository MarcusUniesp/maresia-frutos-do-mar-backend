import { Response } from "express";
import { prisma } from "../prisma/client";
import { AuthRequest } from "../middlewares/auth.middleware";

// GET /api/admin/unidades
export const getAllUnidades = async (req: AuthRequest, res: Response) => {
  try {
    const unidades = await prisma.unidade.findMany({
      include: { fotos: true },
      orderBy: { id: "asc" },
    });
    res.json(unidades);
  } catch (error) {
    console.error("Erro ao buscar unidades:", error);
    res.status(500).json({ error: "Erro interno ao buscar unidades." });
  }
};

// POST /api/admin/unidades
export const createUnidade = async (req: AuthRequest, res: Response) => {
  try {
    const {
      nome,
      endereco,
      latitude,
      longitude,
      telefone,
      cardapioPdfUrl,
      restauranteId,
      descricao,
      especialidade,
      horario,
    } = req.body;

    if (!nome || !endereco || !restauranteId) {
      return res
        .status(400)
        .json({ error: "Nome, endereço e restauranteId são obrigatórios." });
    }

    const unidade = await prisma.unidade.create({
      data: {
        nome,
        endereco,
        latitude: latitude ? Number(latitude) : null,
        longitude: longitude ? Number(longitude) : null,
        telefone,
        cardapioPdfUrl,
        restauranteId: Number(restauranteId),
        descricao,
        especialidade,
        horario,
      },
    });

    res.status(201).json(unidade);
  } catch (error) {
    console.error("Erro ao criar unidade:", error);
    res.status(500).json({ error: "Erro interno ao criar unidade." });
  }
};

// PUT /api/admin/unidades/:id
export const updateUnidade = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const {
      nome,
      endereco,
      latitude,
      longitude,
      telefone,
      cardapioPdfUrl,
      descricao,
      especialidade,
      horario,
    } = req.body;

    const unidade = await prisma.unidade.update({
      where: { id: Number(id) },
      data: {
        nome,
        endereco,
        latitude: latitude ? Number(latitude) : null,
        longitude: longitude ? Number(longitude) : null,
        telefone,
        cardapioPdfUrl,
        descricao,
        especialidade,
        horario,
      },
    });

    res.json(unidade);
  } catch (error) {
    console.error("Erro ao atualizar unidade:", error);
    res.status(500).json({ error: "Erro interno ao atualizar unidade." });
  }
};

// DELETE /api/admin/unidades/:id
export const deleteUnidade = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.unidade.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Unidade removida com sucesso." });
  } catch (error) {
    console.error("Erro ao remover unidade:", error);
    res.status(500).json({ error: "Erro interno ao remover unidade." });
  }
};
