
import './App.css'
import { useState } from 'react'
import Login from './pages/Login'
import PainelAtendente from './pages/PainelAtendente'
import PainelPublico from './pages/PainelPublico'

function App() {
  const [ultimoTicket, setUltimoTicket] = useState(null)
  const [mensagem, setMensagem] = useState('Selecione o tipo de atendimento')
  const [carregando, setCarregando] = useState(false)

  const [tela, setTela] = useState('inicio')
  const [dadosLogin, setDadosLogin] = useState(null)

  const emitirTicket = async (tipo, descricao) => {
    setCarregando(true)
    setMensagem('Emitindo seu ticket...')

    try {
      const resposta = await fetch('http://localhost:3001/api/tickets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ tipo })
      })

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(dados.mensagem || 'Não foi possível emitir o ticket.')
      }

      setUltimoTicket(dados.ticket.numero)
      setMensagem(descricao)
    } catch (erro) {
      setMensagem(erro.message || 'Erro ao conectar com o servidor.')
    } finally {
      setCarregando(false)
    }
  }

  function entrarNoSistema(dados) {
    setDadosLogin(dados)
    setTela('painel')
  }

  function sairDoSistema() {
    setDadosLogin(null)
    setTela('inicio')
  }

  if (tela === 'login') {
    return (
      <div className="app">
        <button onClick={() => setTela('inicio')}>
          Voltar para emissão de tickets
        </button>
        <Login aoLogar={entrarNoSistema} />
      </div>
    )
  }

  if (tela === 'painel') {
    return (
      <div className="app">
        <PainelAtendente
          dadosLogin={dadosLogin}
          aoSair={sairDoSistema}
        />
      </div>
    )
  }

  if (tela === 'publico') {
    return (
      <div className="app">
        <button onClick={() => setTela('inicio')}>
          Voltar para emissão de tickets
        </button>
        <PainelPublico />
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>nassauTickets</h1>
          <p>Sistema de Controle de Atendimento</p>
        </div>

        <span className="status">Sistema online</span>
      </header>

      <main className="main">
        <section className="welcome">
          <h2>Bem-vindo</h2>
          <p>
            Escolha abaixo o tipo de atendimento para emitir seu ticket.
          </p>
        </section>

        <section className="ticket-section">
          <h2>Emitir Ticket</h2>

          <div className="ticket-buttons">
            <button
              disabled={carregando}
              onClick={() => emitirTicket('SP', 'Serviço Prioritário')}
            >
              <strong>SP</strong>
              <span>Serviço Prioritário</span>
            </button>

            <button
              disabled={carregando}
              onClick={() => emitirTicket('SE', 'Retirada de Exames')}
            >
              <strong>SE</strong>
              <span>Retirada de Exames</span>
            </button>

            <button
              disabled={carregando}
              onClick={() => emitirTicket('SG', 'Serviço Geral')}
            >
              <strong>SG</strong>
              <span>Serviço Geral</span>
            </button>
          </div>
        </section>

        <section className="ticket-result">
          <h2>Seu Atendimento</h2>

          {ultimoTicket ? (
            <>
              <p className="ticket-number">{ultimoTicket}</p>
              <p>{mensagem}</p>
              <p className="waiting">
                Aguarde a chamada no painel de atendimento.
              </p>
            </>
          ) : (
            <p>{mensagem}</p>
          )}
        </section>

        <section className="info">
          <div>
            <strong>Horário de funcionamento</strong>
            <span>07:00 às 17:00</span>
          </div>

          <div>
            <strong>Atendimento</strong>
            <span>Laboratório de Análises Clínicas</span>
          </div>
        </section>

        <section>
          <button onClick={() => setTela('login')}>
            Acesso do Funcionário
          </button>

          <button onClick={() => setTela('publico')}>
            Painel de Chamadas
          </button>
        </section>
      </main>

      <footer>
        <p>nassauTickets • Projeto acadêmico</p>
      </footer>
    </div>
  )
}

export default App
