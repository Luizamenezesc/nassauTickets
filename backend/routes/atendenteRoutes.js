const express = require("express");
const router = express.Router();

const atendenteController = require("../controllers/atendenteController");
const verificarToken = require("../middlewares/authMiddleware");

router.post(
    "/",
    verificarToken,
    verificarToken.verificarGerente,
    atendenteController.criarAtendente
);

router.get(
    "/",
    verificarToken,
    verificarToken.verificarGerente,
    atendenteController.buscarAtendentes
);

module.exports = router;