import { Request, Response } from "express";
import { prisma } from "../prisma/client";

//? POST /api/contato
export const createMensagemContato = async (req: Request, res: Response) => {
  try {
    const { nome, email, telefone, mensagem } = req.body;

    // Validação dos campos
    if (!nome || !email || !mensagem) {
      return res
        .status(400)
        .json({ error: "Nome, e-mail e mensagem são obrigatórios." });
    }

    const novaMensagem = await prisma.mensagemContato.create({
      data: {
        nome,
        email,
        telefone: telefone || null,
        mensagem,
      },
    });

    res.status(201).json({
      message: "Mensagem recebida com sucesso!",
      data: novaMensagem,
    });
  } catch (error) {
    console.error("Erro ao salvar mensagem de contato:", error);
    res.status(500).json({ error: "Erro interno ao processar sua mensagem." });
  }
};
