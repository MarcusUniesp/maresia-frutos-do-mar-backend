import express from "express";
import cors from "cors";
import unidadeRoutes from "./routes/unidade.routes";
import fotoRoutes from "./routes/foto.routes";
import redeSocialRoutes from "./routes/redeSocial.routes";
import mensagemContatoRoutes from "./routes/mensagemContato.routes";
import authRoutes from "./routes/auth.routes";
import adminUnidadeRoutes from "./routes/adminUnidade.routes";
import adminFotoRoutes from './routes/adminFoto.routes';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Monta as rotas da API
app.use("/api/unidades", unidadeRoutes);
app.use("/api/fotos", fotoRoutes);
app.use("/api/redes-sociais", redeSocialRoutes);
app.use("/api/contato", mensagemContatoRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin/unidades", adminUnidadeRoutes);
app.use("/api/admin/fotos", adminFotoRoutes);

// Iniciar o servidor
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`\n🚀 Servidor rodando em: http://localhost:${PORT}`);
  console.log(`📦 Banco de dados SQLite pronto.\n`);
});
