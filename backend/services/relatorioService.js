const conexao = require("../config/database");

async function gerarRelatorioDiario(data) {
    const [resultado] = await conexao.promise().query(
        `SELECT
            COUNT(*) AS total_emitidos,
            SUM(CASE WHEN status = 'ATENDIDA' THEN 1 ELSE 0 END) AS total_atendidos,
            SUM(CASE WHEN status = 'NAO_COMPARECEU' THEN 1 ELSE 0 END) AS total_nao_compareceram,
            SUM(CASE WHEN tipo = 'SP' THEN 1 ELSE 0 END) AS total_prioritarios,
            SUM(CASE WHEN tipo = 'SE' THEN 1 ELSE 0 END) AS total_exames,
            SUM(CASE WHEN tipo = 'SG' THEN 1 ELSE 0 END) AS total_gerais
         FROM tickets
         WHERE DATE(data_emissao) = ?`,
        [data]
    );

    const [detalhes] = await conexao.promise().query(
        `SELECT
            t.numero,
            t.tipo,
            t.data_emissao,
            h.data_primeira_chamada,
            h.data_segunda_chamada,
            h.data_inicio,
            h.data_fim,
            h.status,
            a.nome AS atendente,
            g.descricao AS guiche,
            ROUND(TIMESTAMPDIFF(SECOND, h.data_inicio, h.data_fim) / 60, 2) AS tempo_atendimento_minutos
         FROM tickets t
         LEFT JOIN historico_atendimentos h ON h.ticket_id = t.id
         LEFT JOIN atendentes a ON a.id = h.atendente_id
         LEFT JOIN guiches g ON g.id = h.guiche_id
         WHERE DATE(t.data_emissao) = ?
         ORDER BY t.data_emissao`,
        [data]
    );

    const [tempo] = await conexao.promise().query(
        `SELECT
            AVG(TIMESTAMPDIFF(SECOND, data_inicio, data_fim)) AS media_segundos
         FROM historico_atendimentos h
         INNER JOIN tickets t ON t.id = h.ticket_id
         WHERE DATE(t.data_emissao) = ?
           AND h.status = 'ATENDIDA'
           AND h.data_inicio IS NOT NULL
           AND h.data_fim IS NOT NULL`,
        [data]
    );

    return {
        resumo: resultado[0],
        tempo_medio_segundos: tempo[0].media_segundos,
        detalhes
    };
}

async function gerarRelatorioMensal(ano, mes) {
    const [resultado] = await conexao.promise().query(
        `SELECT
            COUNT(*) AS total_emitidos,
            SUM(CASE WHEN status = 'ATENDIDA' THEN 1 ELSE 0 END) AS total_atendidos,
            SUM(CASE WHEN status = 'NAO_COMPARECEU' THEN 1 ELSE 0 END) AS total_nao_compareceram,
            SUM(CASE WHEN tipo = 'SP' THEN 1 ELSE 0 END) AS total_prioritarios,
            SUM(CASE WHEN tipo = 'SE' THEN 1 ELSE 0 END) AS total_exames,
            SUM(CASE WHEN tipo = 'SG' THEN 1 ELSE 0 END) AS total_gerais
         FROM tickets
         WHERE YEAR(data_emissao) = ?
           AND MONTH(data_emissao) = ?`,
        [ano, mes]
    );

    const [detalhes] = await conexao.promise().query(
        `SELECT
            t.numero,
            t.tipo,
            t.data_emissao,
            h.data_primeira_chamada,
            h.data_segunda_chamada,
            h.data_inicio,
            h.data_fim,
            h.status,
            a.nome AS atendente,
            g.descricao AS guiche,
            ROUND(TIMESTAMPDIFF(SECOND, h.data_inicio, h.data_fim) / 60, 2) AS tempo_atendimento_minutos
         FROM tickets t
         LEFT JOIN historico_atendimentos h ON h.ticket_id = t.id
         LEFT JOIN atendentes a ON a.id = h.atendente_id
         LEFT JOIN guiches g ON g.id = h.guiche_id
         WHERE YEAR(t.data_emissao) = ?
           AND MONTH(t.data_emissao) = ?
         ORDER BY t.data_emissao`,
        [ano, mes]
    );

    const [tempo] = await conexao.promise().query(
        `SELECT
            AVG(TIMESTAMPDIFF(SECOND, h.data_inicio, h.data_fim)) AS media_segundos
         FROM historico_atendimentos h
         INNER JOIN tickets t ON t.id = h.ticket_id
         WHERE YEAR(t.data_emissao) = ?
           AND MONTH(t.data_emissao) = ?
           AND h.status = 'ATENDIDA'
           AND h.data_inicio IS NOT NULL
           AND h.data_fim IS NOT NULL`,
        [ano, mes]
    );

    return {
        resumo: resultado[0],
        tempo_medio_segundos: tempo[0].media_segundos,
        detalhes
    };
}

module.exports = {
    gerarRelatorioDiario,
    gerarRelatorioMensal
};