const atendenteService = require("../services/atendenteService");

async function criarAtendente(req, res) {
    try {
        const { nome, usuario, senha, perfil } = req.body;

        const atendente = await atendenteService.cadastrarAtendente(
            nome,
            usuario,
            senha,
            perfil
        );

        return res.status(201).json({
            mensagem: "Atendente cadastrado com sucesso!",
            atendente
        });
    } catch (erro) {
        return res.status(400).json({
            mensagem: erro.message
        });
    }
}

async function buscarAtendentes(req, res) {
    try {
        const atendentes = await atendenteService.listarAtendentes();

        return res.status(200).json({
            total: atendentes.length,
            atendentes
        });
    } catch (erro) {
        return res.status(500).json({
            mensagem: "Erro ao buscar atendentes.",
            erro: erro.message
        });
    }
}

module.exports = {
    criarAtendente,
    buscarAtendentes
};