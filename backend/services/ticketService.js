
const conexao = require("../config/database");

let proximaEtapa = "SP";

function obterDataAtual() {
    const agora = new Date();

    const ano = String(agora.getFullYear()).slice(-2);
    const mes = String(agora.getMonth() + 1).padStart(2, "0");
    const dia = String(agora.getDate()).padStart(2, "0");

    return `${ano}${mes}${dia}`;
}

async function emitirTicket(tipo) {
    if (!["SP", "SE", "SG"].includes(tipo)) {
        throw new Error("Tipo de atendimento inválido.");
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

async function chamarProximoTicket(atendenteId, guicheId) {
    if (!atendenteId || !guicheId) {
        throw new Error("Atendente e guichê são obrigatórios.");
    }

    const [guiches] = await conexao.promise().query(
        `SELECT id
         FROM guiches
         WHERE id = ? AND ativo = TRUE`,
        [guicheId]
    );

    if (guiches.length === 0) {
        throw new Error("Guichê inválido ou inativo.");
    }

    let ticket = null;

    if (proximaEtapa === "SP") {
        ticket = await buscarAguardando("SP");

        if (ticket) {
            proximaEtapa = "SE_OU_SG";
        } else {
            ticket = await buscarAguardando("SE");

            if (!ticket) {
                ticket = await buscarAguardando("SG");
            }
        }
    } else {
        ticket = await buscarAguardando("SE");

        if (!ticket) {
            ticket = await buscarAguardando("SG");
        }

        if (ticket) {
            proximaEtapa = "SP";
        } else {
            ticket = await buscarAguardando("SP");
        }

        if (ticket && ticket.tipo === "SP") {
            proximaEtapa = "SE_OU_SG";
        }
    }

    if (!ticket) {
        return null;
    }

    await conexao.promise().query(
        `UPDATE tickets
         SET status = 'CHAMADA',
             data_primeira_chamada = NOW()
         WHERE id = ?`,
        [ticket.id]
    );

    await conexao.promise().query(
        `INSERT INTO historico_atendimentos
         (ticket_id, atendente_id, guiche_id, data_primeira_chamada, status)
         VALUES (?, ?, ?, NOW(), 'CHAMADA')`,
        [ticket.id, atendenteId, guicheId]
    );

    return await buscarPorNumero(ticket.numero);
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

module.exports = {
    emitirTicket,
    listarTickets,
    chamarProximoTicket,
    iniciarAtendimento,
    finalizarAtendimento,
    chamarNovamente,
    marcarNaoCompareceu
};
