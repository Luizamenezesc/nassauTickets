const conexao = require("../config/database");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function realizarLogin(usuario, senha) {
    if (!usuario || !senha) {
        throw new Error("Usuário e senha são obrigatórios.");
    }

    const [atendentes] = await conexao.promise().query(
        `SELECT id, nome, usuario, senha, perfil, ativo
         FROM atendentes
         WHERE usuario = ?
         LIMIT 1`,
        [usuario]
    );

    const atendente = atendentes[0];

    if (!atendente || !atendente.ativo) {
        throw new Error("Usuário ou senha inválidos.");
    }

    const senhaCorreta = await bcrypt.compare(senha, atendente.senha);

    if (!senhaCorreta) {
        throw new Error("Usuário ou senha inválidos.");
    }

    const token = jwt.sign(
        {
            id: atendente.id,
            nome: atendente.nome,
            perfil: atendente.perfil
        },
        process.env.JWT_SECRET,
        { expiresIn: "8h" }
    );

    return {
        mensagem: "Login realizado com sucesso!",
        token,
        atendente: {
            id: atendente.id,
            nome: atendente.nome,
            usuario: atendente.usuario,
            perfil: atendente.perfil
        }
    };
}

module.exports = {
    realizarLogin
};