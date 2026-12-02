
import { useState } from 'react'

import GerenciarAtendentes from './GerenciarAtendentes'

function PainelAtendente({ dadosLogin, aoSair }) {
  const [guiche, setGuiche] = useState('1')
  const [ticket, setTicket] = useState(null)
  const [mensagem, setMensagem] = useState('Clique em "Chamar próximo" para iniciar.')
  const [carregando, setCarregando] = useState(false)

  const [tipoRelatorio, setTipoRelatorio] = useState('diario')
  const [dataRelatorio, setDataRelatorio] = useState(
    new Date().toLocaleDateString('en-CA')
  )
  const [anoRelatorio, setAnoRelatorio] = useState('2026')
  const [mesRelatorio, setMesRelatorio] = useState('12')
  const [relatorio, setRelatorio] = useState(null)
  const [mensagemRelatorio, setMensagemRelatorio] = useState('')

  const token = dadosLogin.token
  const perfil = dadosLogin.atendente.perfil

  async function executarAcao(rota, corpo = {}) {
    setCarregando(true)
    setMensagem('Processando...')

    try {
      const resposta = await fetch(`http://localhost:3001/api/tickets/${rota}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(corpo)
      })

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(dados.mensagem || 'Não foi possível realizar a operação.')
      }

      if (dados.ticket) setTicket(dados.ticket)

      setMensagem(dados.mensagem || 'Operação realizada com sucesso.')
    } catch (erro) {
      setMensagem(erro.message || 'Erro ao conectar com o servidor.')
    } finally {
      setCarregando(false)
    }
  }

  function chamarProximo() {
    setTicket(null)
    executarAcao('chamar', { guiche_id: Number(guiche) })
  }

  function iniciarAtendimento() {
    if (ticket) executarAcao('iniciar', { numero: ticket.numero })
  }

  function chamarNovamente() {
    if (ticket) executarAcao('chamar-novamente', { numero: ticket.numero })
  }

  function marcarAusencia() {
    if (ticket) executarAcao('nao-compareceu', { numero: ticket.numero })
  }

  function finalizarAtendimento() {
    if (ticket) executarAcao('finalizar', { numero: ticket.numero })
  }

  async function consultarRelatorio() {
    setMensagemRelatorio('Consultando relatório...')
    setRelatorio(null)

    try {
      const rota = tipoRelatorio === 'diario'
        ? `/api/relatorios/diario?data=${dataRelatorio}`
        : `/api/relatorios/mensal?ano=${anoRelatorio}&mes=${mesRelatorio}`

      const resposta = await fetch(`http://localhost:3001${rota}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(dados.mensagem || 'Erro ao consultar relatório.')
      }

      setRelatorio(dados)
      setMensagemRelatorio('Relatório carregado com sucesso.')
    } catch (erro) {
      setMensagemRelatorio(erro.message)
    }
  }

  function formatarTempo(segundos) {
    if (segundos === null || segundos === undefined) return 'Sem dados'
    const minutos = Math.floor(Number(segundos) / 60)
    const resto = Math.round(Number(segundos) % 60)
    return `${minutos} min ${resto} seg`
  }

  return (
    <main className="painel-atendente">
      <header>
        <div>
          <h1>Painel do Atendente</h1>
          <p>Bem-vindo, {dadosLogin.atendente.nome}</p>
        </div>
        <button onClick={aoSair}>Sair</button>
      </header>

      <section>
        <h2>Selecionar guichê</h2>
        <select value={guiche} onChange={(evento) => setGuiche(evento.target.value)}>
          <option value="1">Guichê 1</option>
          <option value="2">Guichê 2</option>
          <option value="3">Guichê 3</option>
        </select>
      </section>

      <section>
        <h2>Atendimento atual</h2>

        {ticket ? (
          <>
            <p className="ticket-number">{ticket.numero}</p>
            <p>Tipo: {ticket.tipo}</p>
            <p>Status: {ticket.status}</p>
          </>
        ) : (
          <p>Nenhum ticket selecionado.</p>
        )}

        <p>{mensagem}</p>
      </section>

      <section className="acoes-atendimento">
        <h2>Ações</h2>

        <button onClick={chamarProximo} disabled={carregando}>
          Chamar próximo
        </button>

        <button
          onClick={iniciarAtendimento}
          disabled={carregando || !ticket || !['CHAMADA', 'CHAMADA_NOVAMENTE'].includes(ticket.status)}
        >
          Iniciar atendimento
        </button>

        <button
          onClick={chamarNovamente}
          disabled={carregando || !ticket || ticket.status !== 'CHAMADA'}
        >
          Chamar novamente
        </button>

        <button
          onClick={marcarAusencia}
          disabled={carregando || !ticket || ticket.status !== 'CHAMADA_NOVAMENTE'}
        >
          Não compareceu
        </button>

        <button
          onClick={finalizarAtendimento}
          disabled={carregando || !ticket || ticket.status !== 'EM_ATENDIMENTO'}
        >
          Finalizar atendimento
        </button>
      </section>

      {perfil === 'GERENTE' && (
        <section className="relatorios">
          <h2>Relatórios gerenciais</h2>

          <label>Tipo de relatório</label>
          <select
            value={tipoRelatorio}
            onChange={(evento) => {
              setTipoRelatorio(evento.target.value)
              setRelatorio(null)
            }}
          >
            <option value="diario">Relatório diário</option>
            <option value="mensal">Relatório mensal</option>
          </select>

          {tipoRelatorio === 'diario' ? (
            <>
              <label>Data</label>
              <input
                type="date"
                value={dataRelatorio}
                onChange={(evento) => setDataRelatorio(evento.target.value)}
              />
            </>
          ) : (
            <>
              <label>Ano</label>
              <input
                type="number"
                value={anoRelatorio}
                onChange={(evento) => setAnoRelatorio(evento.target.value)}
              />

              <label>Mês</label>
              <input
                type="number"
                min="1"
                max="12"
                value={mesRelatorio}
                onChange={(evento) => setMesRelatorio(evento.target.value)}
              />
            </>
          )}

          <button onClick={consultarRelatorio}>
            Consultar relatório
          </button>

          <p>{mensagemRelatorio}</p>

          {relatorio && (
            <div className="resultado-relatorio">
              <h3>Resumo</h3>
              <p>Total emitidos: {relatorio.resumo?.total_emitidos ?? 0}</p>
              <p>Total atendidos: {relatorio.resumo?.total_atendidos ?? 0}</p>
              <p>Não compareceram: {relatorio.resumo?.total_nao_compareceram ?? 0}</p>
              <p>Prioritários (SP): {relatorio.resumo?.total_prioritarios ?? 0}</p>
              <p>Retirada de exames (SE): {relatorio.resumo?.total_exames ?? 0}</p>
              <p>Atendimentos gerais (SG): {relatorio.resumo?.total_gerais ?? 0}</p>
              <p>Tempo médio: {formatarTempo(relatorio.tempo_medio_segundos)}</p>

              <h3>Detalhes dos tickets</h3>

              {relatorio.detalhes?.length ? (
                relatorio.detalhes.map((item) => (
                  <article key={item.numero}>
                    <strong>{item.numero}</strong>
                    <p>Tipo: {item.tipo}</p>
                    <p>Status: {item.status || 'AGUARDANDO'}</p>
                    <p>Atendente: {item.atendente || 'Não informado'}</p>
                    <p>Guichê: {item.guiche || 'Não informado'}</p>
                    <p>Tempo de atendimento: {item.tempo_atendimento_minutos ?? 'Não disponível'} minutos</p>
                  </article>
                ))
              ) : (
                <p>Nenhum ticket encontrado nesse período.</p>
              )}
            </div>
          )}
        </section>
      )}
      {perfil === 'GERENTE' && (
        <GerenciarAtendentes token={token} />
      )}
    </main>
  )
}

export default PainelAtendente
