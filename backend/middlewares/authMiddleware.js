const jwt = require("jsonwebtoken");

function verificarToken(req, res, next) {
    const autorizacao = req.headers.authorization;

    if (!autorizacao) {
        return res.status(401).json({
            mensagem: "Acesso negado. Faça login primeiro."
        });
    }

    const partes = autorizacao.split(" ");

    if (partes.length !== 2 || partes[0] !== "Bearer") {
        return res.status(401).json({
            mensagem: "Formato do token inválido."
        });
    }

    const token = partes[1];

    try {
        const dados = jwt.verify(token, process.env.JWT_SECRET);

        req.atendente = dados;

        next();
    } catch (erro) {
        return res.status(401).json({
            mensagem: "Token inválido ou expirado."
        });
    }
}
function verificarGerente(req, res, next) {
    if (!req.atendente || req.atendente.perfil !== "GERENTE") {
        return res.status(403).json({
            mensagem: "Acesso permitido somente para gerentes."
        });
    }

    next();
}

verificarToken.verificarGerente = verificarGerente;

module.exports = verificarToken;