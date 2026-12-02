
const conexao = require("../config/database");

let proximaEtapa = "SP";

function verificarHorarioFuncionamento() {
    const modoDemonstracao =
        process.env.MODO_DEMONSTRACAO === "true";

    if (modoDemonstracao) {
        return;
    }

    const agora = new Date();

    const minutosAtuais =
        agora.getHours() * 60 + agora.getMinutes();

    const inicio = 7 * 60;
    const fim = 17 * 60;

    if (minutosAtuais < inicio || minutosAtuais >= fim) {
        throw new Error(
            "O atendimento funciona das 07h às 17h."
        );
    }
}

function obterDataAtual() {
    const agora = new Date();

    const ano = String(agora.getFullYear()).slice(-2);
    const mes = String(agora.getMonth() + 1).padStart(2, "0");
    const dia = String(agora.getDate()).padStart(2, "0");

    return `${ano}${mes}${dia}`;
}

async function emitirTicket(tipo) {
    verificarHorarioFuncionamento();

    if (!["SP", "SE", "SG"].includes(tipo)) {        throw new Error("Tipo de atendimento inválido.");
    }

    const data = obterDataAtual();

    const [resultado] = await conexao.promise().query(
        `SELECT COUNT(*) AS total
         FROM tickets
         WHERE numero LIKE ?`,
        [`${data}-${tipo}%`]
    );

    const sequencia = resultado[0].total + 1;
    const numero = `${data}-${tipo}${String(sequencia).padStart(3, "0")}`;

    const [insercao] = await conexao.promise().query(
        `INSERT INTO tickets (numero, tipo, status)
         VALUES (?, ?, 'AGUARDANDO')`,
        [numero, tipo]
    );

    return {
        id: insercao.insertId,
        numero,
        tipo,
        status: "AGUARDANDO"
    };
}

async function listarTickets() {
    const [tickets] = await conexao.promise().query(
        `SELECT
            id,
            numero,
            tipo,
            status,
            data_emissao AS dataEmissao,
            data_primeira_chamada AS dataPrimeiraChamada,
            data_segunda_chamada AS dataSegundaChamada,
            data_inicio_atendimento AS dataInicioAtendimento,
            data_fim_atendimento AS dataFimAtendimento
         FROM tickets
         ORDER BY id DESC`
    );

    return tickets;
}


async function listarUltimasChamadas() {
    const [tickets] = await conexao.promise().query(
        `SELECT
            t.numero,
            t.tipo,
            t.status,
            h.guiche_id AS guicheId,
            g.descricao AS guiche
         FROM historico_atendimentos h
         INNER JOIN tickets t ON h.ticket_id = t.id
         LEFT JOIN guiches g ON h.guiche_id = g.id
         WHERE t.status IN ('CHAMADA', 'CHAMADA_NOVAMENTE', 'EM_ATENDIMENTO', 'ATENDIDA')
         ORDER BY h.data_primeira_chamada DESC, h.id DESC
         LIMIT 5`
    );

    return tickets;
}

async function chamarProximoTicket(atendenteId, guicheId) {
    verificarHorarioFuncionamento();

    if (!atendenteId || !guicheId) {        throw new Error("Atendente e guichê são obrigatórios.");
    }

    const conexaoIndividual = await conexao.promise().getConnection();

    try {
        await conexaoIndividual.beginTransaction();

        const [guiches] = await conexaoIndividual.query(
            `SELECT id
             FROM guiches
             WHERE id = ? AND ativo = TRUE`,
            [guicheId]
        );

        if (guiches.length === 0) {
            throw new Error("Guichê inválido ou inativo.");
        }

        let ticket = null;
        const etapaAtual = proximaEtapa;

        async function buscar(tipo) {
            const [tickets] = await conexaoIndividual.query(
                `SELECT id, numero, tipo, status
                 FROM tickets
                 WHERE tipo = ? AND status = 'AGUARDANDO'
                 ORDER BY id ASC
                 LIMIT 1
                 FOR UPDATE`,
                [tipo]
            );

            return tickets[0] || null;
        }

        if (etapaAtual === "SP") {
            ticket = await buscar("SP");

            if (ticket) {
                proximaEtapa = "SE_OU_SG";
            } else {
                ticket = await buscar("SE");
                if (!ticket) ticket = await buscar("SG");
            }
        } else {
            ticket = await buscar("SE");
            if (!ticket) ticket = await buscar("SG");

            if (ticket) {
                proximaEtapa = "SP";
            } else {
                ticket = await buscar("SP");
                if (ticket) proximaEtapa = "SE_OU_SG";
            }
        }

        if (!ticket) {
            await conexaoIndividual.commit();
            return null;
        }

        await conexaoIndividual.query(
            `UPDATE tickets
             SET status = 'CHAMADA',
                 data_primeira_chamada = NOW()
             WHERE id = ? AND status = 'AGUARDANDO'`,
            [ticket.id]
        );

        await conexaoIndividual.query(
            `INSERT INTO historico_atendimentos
             (ticket_id, atendente_id, guiche_id, data_primeira_chamada, status)
             VALUES (?, ?, ?, NOW(), 'CHAMADA')`,
            [ticket.id, atendenteId, guicheId]
        );

        await conexaoIndividual.commit();

        return await buscarPorNumero(ticket.numero);

    } catch (erro) {
        await conexaoIndividual.rollback();
        throw erro;
    } finally {
        conexaoIndividual.release();
    }
}

async function buscarAguardando(tipo) {
    const [tickets] = await conexao.promise().query(
        `SELECT id, numero, tipo, status
         FROM tickets
         WHERE tipo = ? AND status = 'AGUARDANDO'
         ORDER BY id ASC
         LIMIT 1`,
        [tipo]
    );

    return tickets[0] || null;
}

async function buscarPorNumero(numero) {
    const [tickets] = await conexao.promise().query(
        `SELECT
            id,
            numero,
            tipo,
            status,
            data_emissao AS dataEmissao,
            data_primeira_chamada AS dataPrimeiraChamada,
            data_segunda_chamada AS dataSegundaChamada,
            data_inicio_atendimento AS dataInicioAtendimento,
            data_fim_atendimento AS dataFimAtendimento
         FROM tickets
         WHERE numero = ?`,
        [numero]
    );

    return tickets[0] || null;
}

async function iniciarAtendimento(numero) {
    const ticket = await buscarPorNumero(numero);

    if (!ticket) {
        throw new Error("Ticket não encontrado.");
    }

    if (
        ticket.status !== "CHAMADA" &&
        ticket.status !== "CHAMADA_NOVAMENTE"
    ) {
        throw new Error("O ticket precisa estar chamado para iniciar o atendimento.");
    }

    await conexao.promise().query(
        `UPDATE tickets
         SET status = 'EM_ATENDIMENTO',
             data_inicio_atendimento = NOW()
         WHERE numero = ?`,
        [numero]
    );

await conexao.promise().query(
    `UPDATE historico_atendimentos
     SET data_inicio = NOW(),
         status = 'EM_ATENDIMENTO'
     WHERE ticket_id = ?
     ORDER BY id DESC
     LIMIT 1`,
    [ticket.id]
);

    return await buscarPorNumero(numero);
}

async function chamarNovamente(numero) {
    const ticket = await buscarPorNumero(numero);

    if (!ticket) {
        throw new Error("Ticket não encontrado.");
    }

    if (ticket.status !== "CHAMADA") {
        throw new Error("Somente tickets já chamados podem receber uma nova chamada.");
    }

    await conexao.promise().query(
        `UPDATE tickets
         SET status = 'CHAMADA_NOVAMENTE',
             data_segunda_chamada = NOW()
         WHERE numero = ?`,
        [numero]
    );

await conexao.promise().query(
    `UPDATE historico_atendimentos
     SET data_segunda_chamada = NOW(),
         status = 'CHAMADA_NOVAMENTE'
     WHERE ticket_id = ?
     ORDER BY id DESC
     LIMIT 1`,
    [ticket.id]
);

    return await buscarPorNumero(numero);
}

async function marcarNaoCompareceu(numero) {
    const ticket = await buscarPorNumero(numero);

    if (!ticket) {
        throw new Error("Ticket não encontrado.");
    }

    if (ticket.status !== "CHAMADA_NOVAMENTE") {
        throw new Error("O ticket precisa ter recebido a segunda chamada.");
    }

    await conexao.promise().query(
        `UPDATE tickets
         SET status = 'NAO_COMPARECEU'
         WHERE numero = ?`,
        [numero]
    );

await conexao.promise().query(
    `UPDATE historico_atendimentos
     SET status = 'NAO_COMPARECEU'
     WHERE ticket_id = ?
     ORDER BY id DESC
     LIMIT 1`,
    [ticket.id]
);

    return await buscarPorNumero(numero);
}

async function finalizarAtendimento(numero) {
    const ticket = await buscarPorNumero(numero);

    if (!ticket) {
        throw new Error("Ticket não encontrado.");
    }

    if (ticket.status !== "EM_ATENDIMENTO") {
        throw new Error("O ticket não está em atendimento.");
    }

    await conexao.promise().query(
        `UPDATE tickets
         SET status = 'ATENDIDA',
             data_fim_atendimento = NOW()
         WHERE numero = ?`,
        [numero]
    );

await conexao.promise().query(
    `UPDATE historico_atendimentos
     SET data_fim = NOW(),
         status = 'ATENDIDA'
     WHERE ticket_id = ?
     ORDER BY id DESC
     LIMIT 1`,
    [ticket.id]
);

    return await buscarPorNumero(numero);
}

async function descartarTicketsAguardando() {
    if (process.env.MODO_DEMONSTRACAO === "true") {
        return 0;
    }

    const [resultado] = await conexao.promise().query(
        `UPDATE tickets
         SET status = 'DESCARTADA'
         WHERE status = 'AGUARDANDO'`
    );

    return resultado.affectedRows;
}

module.exports = {
    emitirTicket,
    listarTickets,
    listarUltimasChamadas,
    chamarProximoTicket,
    iniciarAtendimento,
    finalizarAtendimento,
    chamarNovamente,
    marcarNaoCompareceu,
    descartarTicketsAguardando
};