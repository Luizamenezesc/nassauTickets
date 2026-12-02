
const ticketService = require("../services/ticketService");

async function criarTicket(req, res) {
    try {
        const { tipo } = req.body;
        const ticket = await ticketService.emitirTicket(tipo);

        return res.status(201).json({
            mensagem: "Ticket emitido com sucesso!",
            ticket
        });
    } catch (erro) {
        return res.status(400).json({
            mensagem: erro.message
        });
    }
}

async function buscarTickets(req, res) {
    try {
        const tickets = await ticketService.listarTickets();

        return res.status(200).json({
            total: tickets.length,
            tickets
        });
    } catch (erro) {
        return res.status(500).json({
            mensagem: "Erro ao buscar tickets.",
            erro: erro.message
        });
    }
}


async function buscarUltimasChamadas(req, res) {
    try {
        const tickets = await ticketService.listarUltimasChamadas();

        return res.status(200).json({
            total: tickets.length,
            tickets
        });
    } catch (erro) {
        return res.status(500).json({
            mensagem: "Erro ao buscar as últimas chamadas.",
            erro: erro.message
        });
    }
}

async function chamarProximo(req, res) {
    try {
        const { guiche_id } = req.body;
        const atendenteId = req.atendente.id;

        const ticket = await ticketService.chamarProximoTicket(
            atendenteId,
            guiche_id
        );

        if (!ticket) {
            return res.status(404).json({
                mensagem: "Não existem tickets aguardando atendimento."
            });
        }

        return res.status(200).json({
            mensagem: "Ticket chamado com sucesso!",
            ticket
        });
    } catch (erro) {
        return res.status(400).json({
            mensagem: erro.message
        });
    }
}

async function iniciarAtendimento(req, res) {
    try {
        const { numero } = req.body;
        const ticket = await ticketService.iniciarAtendimento(numero);

        return res.status(200).json({
            mensagem: "Atendimento iniciado com sucesso!",
            ticket
        });
    } catch (erro) {
        return res.status(400).json({
            mensagem: erro.message
        });
    }
}

async function finalizarAtendimento(req, res) {
    try {
        const { numero } = req.body;
        const ticket = await ticketService.finalizarAtendimento(numero);

        return res.status(200).json({
            mensagem: "Atendimento finalizado com sucesso!",
            ticket
        });
    } catch (erro) {
        return res.status(400).json({
            mensagem: erro.message
        });
    }
}

async function chamarNovamente(req, res) {
    try {
        const { numero } = req.body;
        const ticket = await ticketService.chamarNovamente(numero);

        return res.status(200).json({
            mensagem: "Segunda chamada realizada com sucesso!",
            ticket
        });
    } catch (erro) {
        return res.status(400).json({
            mensagem: erro.message
        });
    }
}

async function marcarNaoCompareceu(req, res) {
    try {
        const { numero } = req.body;
        const ticket = await ticketService.marcarNaoCompareceu(numero);

        return res.status(200).json({
            mensagem: "Ticket marcado como não compareceu!",
            ticket
        });
    } catch (erro) {
        return res.status(400).json({
            mensagem: erro.message
        });
    }
}

module.exports = {
    criarTicket,
    buscarTickets,
    buscarUltimasChamadas,
    chamarProximo,
    iniciarAtendimento,
    finalizarAtendimento,
    chamarNovamente,
    marcarNaoCompareceu
};
