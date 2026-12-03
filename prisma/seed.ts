/// <reference types="node" />

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🧹 Limpando banco de dados existente...");

  // Limpa os dados na ordem inversa das relações para evitar erros de FK (chave estrangeira)
  await prisma.foto.deleteMany();
  await prisma.unidade.deleteMany();
  await prisma.redeSocial.deleteMany();
  await prisma.restaurante.deleteMany();

  console.log("🌱 Inserindo dados...");

  await prisma.restaurante.create({
    data: {
      nome: "Maresia Frutos do Mar",
      descricao:
        "O melhor da culinária marítima com o sabor autêntico do oceano.",

      unidades: {
        create: [
          {
            nome: "Maresia - Unidade Centro",
            endereco: "Av. Eng. Roberto Freire, 3980 Ponta Negra",
            latitude: -5.8725906,
            longitude: -35.18042,
            telefone: "(11) 3456-7890",
            cardapioPdfUrl: "/pdfs/centro.pdf",
            descricao:
              "Nossa unidade principal no coração da cidade, com vista para o mar e ambiente sofisticado.",
            especialidade: "Frutos do Mar Premium",
            horario: "Ter a Dom: 18h às 23h30",
            fotos: {
              create: [
                {
                  url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
                  legenda: "Ambiente sofisticado com vista para o mar",
                },
                {
                  url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
                  legenda: "Nossos pratos especiais de frutos do mar",
                },
                {
                  url: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80",
                  legenda: "Decoração aconchegante e elegante",
                },
                {
                  url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
                  legenda: "Experiência gastronômica única",
                },
              ],
            },
          },
          {
            nome: "Maresia - Unidade Beach",
            endereco: "Rua Pedro Fonseca Filho, 8887 Ponta Negra",
            latitude: -5.882195,
            longitude: -35.176464,
            telefone: "(11) 2345-6789",
            cardapioPdfUrl: "/pdfs/ponta-negra.pdf",
            descricao:
              "Localizada na praia, perfeita para almoços de fim de semana com a família.",
            especialidade: "Petiscos e Drinks",
            horario: "Seg a Dom: 11h30 às 22h",
            fotos: {
              create: [
                {
                  url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
                  legenda: "Vista privilegiada para a praia",
                },
                {
                  url: "https://images.unsplash.com/photo-1534939561126-655d645a42e6?w=800&q=80",
                  legenda: "Área externa com mesas na areia",
                },
                {
                  url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
                  legenda: "Nossa famosa pizza de frutos do mar",
                },
              ],
            },
          },
          {
            nome: "Maresia - Unidade Mall",
            endereco: "Shopping Midway Mall Terceiro Piso",
            latitude: -5.811776,
            longitude: -35.206689,
            telefone: "(11) 4567-8901",
            cardapioPdfUrl: null, // Propositalmente nulo para teste
            descricao:
              "No shopping, ideal para quem busca praticidade sem abrir mão da qualidade.",
            especialidade: "Menu Executivo",
            horario: "Seg a Sáb: 10h às 22h | Dom: 12h às 20h",
            fotos: {
              create: [], // Propositalmente nulo para teste
            },
          },
        ],
      },

      // Cria as redes sociais do restaurante
      redesSociais: {
        create: [
          {
            nome: "Instagram",
            url: "https://instagram.com",
            icone: "instagram",
          },
          { nome: "Facebook", url: "https://facebook.com", icone: "facebook" },
          {
            nome: "WhatsApp",
            url: "https://wa.me/5511999999999",
            icone: "whatsapp",
          },
        ],
      },
    },
  });

  // Cria um administrador padrão
  const bcrypt = require('bcryptjs');
  const senhaHash = await bcrypt.hash('admin123', 10);

  await (prisma as any).admin.create({
    data: {
      email: 'admin@maresia.com',
      senha: senhaHash,
      nome: 'Administrador',
    },
  });

  console.log('👤 Admin padrão criado: admin@maresia.com / admin123');

  console.log("✅ Seed concluído com sucesso! O banco de dados está pronto.");
}

main()
  .catch((e) => {
    console.error("❌ Erro ao executar o seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
