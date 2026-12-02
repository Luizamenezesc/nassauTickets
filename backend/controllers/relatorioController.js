const relatorioService = require("../services/relatorioService");

async function relatorioDiario(req, res) {
    try {
        const { data } = req.query;

        if (!data || !/^\d{4}-\d{2}-\d{2}$/.test(data)) {
            return res.status(400).json({
                mensagem: "Informe uma data válida. Exemplo: ?data=2026-12-02"
            });
        }

        const relatorio = await relatorioService.gerarRelatorioDiario(data);

        return res.status(200).json(relatorio);
    } catch (erro) {
        console.error("Erro ao gerar relatório diário:", erro);

        return res.status(500).json({
            mensagem: "Não foi possível gerar o relatório diário."
        });
    }
}

async function relatorioMensal(req, res) {
    try {
        const { ano, mes } = req.query;

        const anoNumero = Number(ano);
        const mesNumero = Number(mes);

        if (
            !Number.isInteger(anoNumero) ||
            !Number.isInteger(mesNumero) ||
            anoNumero < 2000 ||
            anoNumero > 2100 ||
            mesNumero < 1 ||
            mesNumero > 12
        ) {
            return res.status(400).json({
                mensagem: "Informe um ano e mês válidos. Exemplo: ?ano=2026&mes=12"
            });
        }

        const relatorio = await relatorioService.gerarRelatorioMensal(
            anoNumero,
            mesNumero
        );

        return res.status(200).json(relatorio);
    } catch (erro) {
        console.error("Erro ao gerar relatório mensal:", erro);

        return res.status(500).json({
            mensagem: "Não foi possível gerar o relatório mensal."
        });
    }
}

module.exports = {
    relatorioDiario,
    relatorioMensal
};