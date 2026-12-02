const authService = require("../services/authService");

async function login(req, res) {
    try {
        const { usuario, senha } = req.body;

        const resultado = await authService.realizarLogin(usuario, senha);

        return res.status(200).json(resultado);
    } catch (erro) {
        return res.status(401).json({
            mensagem: erro.message
        });
    }
}

module.exports = {
    login
};