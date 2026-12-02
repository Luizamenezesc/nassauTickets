const express = require("express");
const router = express.Router();

const relatorioController = require("../controllers/relatorioController");
const verificarToken = require("../middlewares/authMiddleware");

// Relatório diário
router.get(
    "/diario",
    verificarToken,
    verificarToken.verificarGerente,
    relatorioController.relatorioDiario
);

// Relatório mensal
router.get(
    "/mensal",
    verificarToken,
    verificarToken.verificarGerente,
    relatorioController.relatorioMensal
);

module.exports = router;