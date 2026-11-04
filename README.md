# ⚙️ Maresia Frutos do Mar - API Backend

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)

> **API RESTful robusta e tipada para o sistema de gerenciamento do restaurante Maresia Frutos do Mar.**

## 📖 Sobre o Projeto

Este repositório contém a camada de **Backend** da aplicação **Maresia Frutos do Mar**. Esta API fornece os dados dinâmicos necessários para o frontend React, garantindo escalabilidade, separação de responsabilidades e facilidade de manutenção.

A API foi construída utilizando **Node.js** com **Express**, escrita inteiramente em **TypeScript** para garantir segurança de tipos, e utiliza o **Prisma ORM** para interagir com o banco de dados, seguindo o padrão de arquitetura **MVC (Model-View-Controller)** simplificado.

## ✨ Funcionalidades Principais (Endpoints)

A API expõe os seguintes recursos, alinhados aos Requisitos Funcionais (RF) do projeto:

- **Gestão de Unidades:** Endpoints para listar todas as unidades do restaurante e buscar detalhes de uma unidade específica (incluindo suas fotos aninhadas).
- **Galeria de Fotos:** Rota dedicada para recuperar as imagens associadas a cada unidade, alimentando a galeria do frontend.
- **Redes Sociais:** Endpoint para listar os links oficiais das redes sociais do restaurante.
- **Mensagens de Contato:** Endpoint para receber e persistir no banco de dados as mensagens enviadas pelo formulário de contato.

## 🛠️ Tecnologias Utilizadas

- **Runtime:** Node.js
- **Framework Web:** Express.js
- **Linguagem:** TypeScript
- **ORM:** Prisma
- **Banco de Dados:** SQLite
- **Utilitários:** CORS e Dotenv

## 🚀 Execução do Projeto

### 1. Pré-requisitos

Certifique-se de ter o [Node.js](https://nodejs.org/) (versão 18 ou superior) instalado.

### 2. Clonar e Instalar

```bash
# Clone o repositório
git clone https://github.com/MarcusUniesp/maresia-frutos-do-mar-backend.git

# Instale as dependências
npm install

# Gere o cliente Prisma e aplique as migrações iniciais
npx prisma migrate dev --name init

# Popule o banco de dados usando a seed presente no código
npx prisma db seed

# Inicie o servidor
npm run dev
```

## 👥 Equipe de Desenvolvimento

| Nome                | Função                           | Matrícula     |
| :------------------ | :------------------------------- | :------------ |
| **Marcus Vinicius** | Desenvolvedor Frontend & Backend | 2024210220057 |
