const conexao = require("../config/database");
const bcrypt = require("bcryptjs");

async function cadastrarAtendente(nome, usuario, senha, perfil = "ATENDENTE") {
    if (!nome || !usuario || !senha) {
        throw new Error("Nome, usuário e senha são obrigatórios.");
    }

    if (!["ATENDENTE", "GERENTE"].includes(perfil)) {
        throw new Error("Perfil inválido.");
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const [resultado] = await conexao.promise().query(
        `INSERT INTO atendentes (nome, usuario, senha, perfil)
         VALUES (?, ?, ?, ?)`,
        [nome, usuario, senhaHash, perfil]
    );

    return {
        id: resultado.insertId,
        nome,
        usuario,
        perfil
    };
}

async function listarAtendentes() {
    const [atendentes] = await conexao.promise().query(
        `SELECT id, nome, usuario, perfil, ativo
         FROM atendentes
         ORDER BY nome ASC`
    );

    return atendentes;
}

module.exports = {
    cadastrarAtendente,
    listarAtendentes
};