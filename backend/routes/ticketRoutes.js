const express = require("express");

const router = express.Router();

const ticketController = require("../controllers/ticketController");
const verificarToken = require("../middlewares/authMiddleware");

// Rota pública para emitir um ticket
router.post("/", ticketController.criarTicket);

// Rota pública para consultar os tickets
router.get("/", ticketController.buscarTickets);

// Rota pública para consultar as cinco últimas chamadas
router.get("/ultimas-chamadas", ticketController.buscarUltimasChamadas);

// Rotas protegidas: exigem login
router.post("/chamar", verificarToken, ticketController.chamarProximo);

router.post("/iniciar", verificarToken, ticketController.iniciarAtendimento);

router.post("/finalizar", verificarToken, ticketController.finalizarAtendimento);

router.post("/chamar-novamente", verificarToken, ticketController.chamarNovamente);

router.post("/nao-compareceu", verificarToken, ticketController.marcarNaoCompareceu);

module.exports = router;