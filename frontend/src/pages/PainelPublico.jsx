
import { useEffect, useState } from 'react'

function PainelPublico() {
  const [tickets, setTickets] = useState([])
  const [mensagem, setMensagem] = useState('Aguardando chamadas...')
  const [ultimaChamada, setUltimaChamada] = useState(null)

  async function buscarChamadas() {
    try {
      const resposta = await fetch(
        'http://localhost:3001/api/tickets/ultimas-chamadas'
      )

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(dados.mensagem || 'Erro ao buscar chamadas.')
      }

      setTickets(dados.tickets || [])
      setMensagem('Painel atualizado')

      const chamadaAtual = dados.tickets?.[0]

      if (
        chamadaAtual &&
        chamadaAtual.status === 'CHAMADA' &&
        chamadaAtual.numero !== ultimaChamada
      ) {
        setUltimaChamada(chamadaAtual.numero)

        const fala = new SpeechSynthesisUtterance(
          `Senha ${chamadaAtual.numero}. Dirija-se ao ${chamadaAtual.guiche || 'guichê'}.`
        )

        fala.lang = 'pt-BR'
        window.speechSynthesis.cancel()
        window.speechSynthesis.speak(fala)
      }
    } catch (erro) {
      setMensagem(erro.message || 'Erro ao conectar com o servidor.')
    }
  }

  useEffect(() => {
    buscarChamadas()

    const intervalo = setInterval(buscarChamadas, 5000)

    return () => clearInterval(intervalo)
  }, [ultimaChamada])

  return (
    <main className="painel-publico">
      <header>
        <h1>nassauTickets</h1>
        <h2>Painel de Chamadas</h2>
        <p>Laboratório de Análises Clínicas</p>
      </header>

      <section className="chamada-atual">
        <h2>Últimas chamadas</h2>

        {tickets.length > 0 ? (
          <div className="lista-chamadas">
            {tickets.map((ticket) => (
              <article key={ticket.numero} className="chamada-card">
                <div>
                  <strong>{ticket.numero}</strong>
                  <span>Tipo: {ticket.tipo}</span>
                </div>

                <div>
                  <span>{ticket.guiche || 'Guichê não informado'}</span>
                  <span>Status: {ticket.status}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p>Nenhuma chamada realizada ainda.</p>
        )}
      </section>

      <footer>
        <p>{mensagem}</p>
        <p>Fique atento ao seu número e dirija-se ao guichê indicado.</p>
      </footer>
    </main>
  )
}

export default PainelPublico
