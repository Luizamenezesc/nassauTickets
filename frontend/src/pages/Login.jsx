
import { useState } from 'react'

function Login({ aoLogar }) {
  const [usuario, setUsuario] = useState('')
  const [senha, setSenha] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function realizarLogin(evento) {
    evento.preventDefault()
    setMensagem('')
    setCarregando(true)

    try {
      const resposta = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ usuario, senha })
      })

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(dados.mensagem || 'Não foi possível entrar.')
      }

      aoLogar(dados)
    } catch (erro) {
      setMensagem(erro.message || 'Erro ao conectar com o servidor.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={realizarLogin}>
        <h1>nassauTickets</h1>
        <h2>Login do Funcionário</h2>

        <label htmlFor="usuario">Usuário</label>
        <input
          id="usuario"
          type="text"
          value={usuario}
          onChange={(evento) => setUsuario(evento.target.value)}
          placeholder="Digite seu usuário"
          required
        />

        <label htmlFor="senha">Senha</label>
        <input
          id="senha"
          type="password"
          value={senha}
          onChange={(evento) => setSenha(evento.target.value)}
          placeholder="Digite sua senha"
          required
        />

        {mensagem && <p className="login-error">{mensagem}</p>}

        <button type="submit" disabled={carregando}>
          {carregando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </div>
  )
}

export default Login
