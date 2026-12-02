
const express = require("express");
const conexao = require("./config/database");

const app = express();
const PORT = 3001;

app.use(express.json());

// Importa as rotas de tickets
const ticketRoutes = require("./routes/ticketRoutes");

const atendenteRoutes = require("./routes/atendenteRoutes");

const authRoutes = require("./routes/authRoutes");

const relatorioRoutes = require("./routes/relatorioRoutes");

// Disponibiliza as rotas
app.use("/api/tickets", ticketRoutes);

app.use("/api/atendentes", atendenteRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/relatorios", relatorioRoutes);

// Rota inicial
app.get("/", (req, res) => {
    res.json({
        mensagem: "Servidor do nassauTickets funcionando!"
    });
});

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
