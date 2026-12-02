
import { useEffect, useState } from 'react'

function GerenciarAtendentes({ token }) {
  const [atendentes, setAtendentes] = useState([])
  const [nome, setNome] = useState('')
  const [usuario, setUsuario] = useState('')
  const [senha, setSenha] = useState('')
  const [perfil, setPerfil] = useState('ATENDENTE')
  const [mensagem, setMensagem] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function buscarAtendentes() {
    try {
      const resposta = await fetch('http://localhost:3001/api/atendentes', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(dados.mensagem || 'Erro ao buscar atendentes.')
      }

      setAtendentes(dados.atendentes || [])
    } catch (erro) {
      setMensagem(erro.message)
    }
  }

  useEffect(() => {
    buscarAtendentes()
  }, [])

  async function cadastrarAtendente(evento) {
    evento.preventDefault()
    setCarregando(true)
    setMensagem('')

    try {
      const resposta = await fetch('http://localhost:3001/api/atendentes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ nome, usuario, senha, perfil })
      })

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(dados.mensagem || 'Erro ao cadastrar funcionário.')
      }

      setMensagem('Funcionário cadastrado com sucesso!')
      setNome('')
      setUsuario('')
      setSenha('')
      setPerfil('ATENDENTE')
      await buscarAtendentes()
    } catch (erro) {
      setMensagem(erro.message)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <section className="gerenciar-atendentes">
      <h2>Gerenciar funcionários</h2>

      <form onSubmit={cadastrarAtendente}>
        <label>Nome completo</label>
        <input
          type="text"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
          placeholder="Digite o nome"
          required
        />

        <label>Nome de usuário</label>
        <input
          type="text"
          value={usuario}
          onChange={(evento) => setUsuario(evento.target.value)}
          placeholder="Digite o usuário"
          required
        />

        <label>Senha inicial</label>
        <input
          type="password"
          value={senha}
          onChange={(evento) => setSenha(evento.target.value)}
          placeholder="Crie uma senha"
          required
          minLength={6}
        />

        <label>Perfil</label>
        <select
          value={perfil}
          onChange={(evento) => setPerfil(evento.target.value)}
        >
          <option value="ATENDENTE">Atendente</option>
          <option value="GERENTE">Gerente</option>
        </select>

        <button type="submit" disabled={carregando}>
          {carregando ? 'Cadastrando...' : 'Cadastrar funcionário'}
        </button>
      </form>

      {mensagem && <p>{mensagem}</p>}

      <h3>Funcionários cadastrados</h3>

      {atendentes.length === 0 ? (
        <p>Nenhum funcionário encontrado.</p>
      ) : (
        atendentes.map((atendente) => (
          <article key={atendente.id}>
            <strong>{atendente.nome}</strong>
            <p>Usuário: {atendente.usuario}</p>
            <p>Perfil: {atendente.perfil}</p>
            <p>Situação: {atendente.ativo ? 'Ativo' : 'Inativo'}</p>
          </article>
        ))
      )}
    </section>
  )
}

export default GerenciarAtendentes
