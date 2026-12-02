
const express = require("express");
const cors = require("cors");
const conexao = require("./config/database");

const ticketService = require("./services/ticketService");

const app = express();
const PORT = 3001;

// Permite a comunicação com o frontend React
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"]
}));

app.use(express.json());

// Importa as rotas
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

let ultimaDataFechamento = null;
let fechamentoEmAndamento = false;

async function verificarFechamentoDiario() {
    if (process.env.MODO_DEMONSTRACAO === "true") {
        return;
    }

    if (fechamentoEmAndamento) {
        return;
    }

    const partes = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Recife",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
    }).formatToParts(new Date());

    const horario = {};

    partes.forEach(parte => {
        horario[parte.type] = parte.value;
    });

    const dataAtual = `${horario.year}-${horario.month}-${horario.day}`;
    const horaAtual = Number(horario.hour);
    const minutoAtual = Number(horario.minute);

    if (horaAtual < 17) {
        return;
    }

    if (ultimaDataFechamento === dataAtual) {
        return;
    }

    fechamentoEmAndamento = true;

    try {
        const total = await ticketService.descartarTicketsAguardando();

        ultimaDataFechamento = dataAtual;

        console.log(
            `Encerramento diário concluído. ${total} tickets descartados.`
        );
    } catch (erro) {
        console.error("Erro ao encerrar a fila:", erro.message);
    } finally {
        fechamentoEmAndamento = false;
    }
}

// Verifica o encerramento da fila ao iniciar e a cada minuto
verificarFechamentoDiario();
setInterval(verificarFechamentoDiario, 60 * 1000);

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
