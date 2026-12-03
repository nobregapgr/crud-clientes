
import { useEffect, useState } from 'react'
import './App.css'

function App() {

  // Informações dos clientes e dos campos do formulário
  const [clientes, setClientes] = useState([])

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [idade, setIdade] = useState('')

  // Controla as mensagens exibidas para o usuário
  const [mensagem, setMensagem] = useState('')
  const [tipoMensagem, setTipoMensagem] = useState('')

  // Controla a exibição do formulário
  const [mostrarFormulario, setMostrarFormulario] = useState(false)

  // Guarda o ID do cliente que estamos editando
  const [clienteEditando, setClienteEditando] = useState(null)

  // Pesquisa e ordenação
  const [busca, setBusca] = useState('')
  const [ordenacao, setOrdenacao] = useState('nome-az')

  // Configurações da paginação
  const [paginaAtual, setPaginaAtual] = useState(1)
  const [clientesPorPagina] = useState(5)

  // Controla o carregamento inicial dos clientes
  const [carregando, setCarregando] = useState(true)

  // Controla o envio do formulário
  const [salvando, setSalvando] = useState(false)

  // Guarda o ID do cliente que está sendo excluído
  const [clienteExcluindo, setClienteExcluindo] = useState(null)

  // Controla a direção da animação entre páginas
  const [direcaoAnimacao, setDirecaoAnimacao] = useState('direita')

  // A Home é a primeira tela exibida ao entrar no site
  const [abaAtiva, setAbaAtiva] = useState('home')

  // Controla qual cliente está aguardando confirmação de exclusão
const [clienteParaExcluir, setClienteParaExcluir] = useState(null)

  // Voltamos para a primeira página quando a pesquisa ou ordenação mudar
  useEffect(() => {
    setPaginaAtual(1)
  }, [busca, ordenacao])

  // BUSCANDO OS CLIENTES NO BANCO DE DADOS
  useEffect(() => {

    async function carregarClientes() {

      try {
        const resposta = await fetch('http://127.0.0.1:8000/clientes')

        if (!resposta.ok) {
          setMensagem('Não foi possível carregar os clientes.')
          setTipoMensagem('erro')
          return
        }

        const dados = await resposta.json()
        setClientes(dados)

      } catch (erro) {
        setMensagem('Erro de conexão com o servidor. Verifique se o backend está ligado.')
        setTipoMensagem('erro')

      } finally {
        setCarregando(false)
      }
    }

    carregarClientes()

  }, [])

  // CADASTRANDO OU EDITANDO UM CLIENTE
  async function cadastrarCliente(evento) {

    evento.preventDefault()

    // Evitamos espaços extras no nome
    const nomeLimpo = nome.trim()

    if (nomeLimpo.length < 2) {
      setMensagem('O nome precisa ter pelo menos 2 caracteres.')
      setTipoMensagem('erro')
      return
    }

    // Verificamos se a idade é um número inteiro positivo
    const idadeNumero = Number(idade)

    if (!Number.isInteger(idadeNumero) || idadeNumero <= 0) {
      setMensagem('Informe uma idade válida.')
      setTipoMensagem('erro')
      return
    }

    setSalvando(true)

    try {

      // Verificamos se estamos editando um cliente
      if (clienteEditando !== null) {

        const resposta = await fetch(`http://127.0.0.1:8000/clientes/${clienteEditando}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            nome: nomeLimpo,
            email: email.trim(),
            idade: idadeNumero
          })
        })

        if (!resposta.ok) {
          const erro = await resposta.json()

          setMensagem(erro.detail || 'Não foi possível atualizar o cliente.')
          setTipoMensagem('erro')
          return
        }

        const clienteAtualizado = await resposta.json()

        setClientes(clientes.map((cliente) =>
          cliente.id === clienteEditando ? clienteAtualizado : cliente
        ))

        setMensagem('Cliente atualizado com sucesso!')
        setTipoMensagem('sucesso')

      } else {

        // Enviamos um novo cliente para o backend
        const resposta = await fetch('http://127.0.0.1:8000/clientes', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            nome: nomeLimpo,
            email: email.trim(),
            idade: idadeNumero
          })
        })

        if (!resposta.ok) {
          const erro = await resposta.json()

          setMensagem(erro.detail || 'Não foi possível cadastrar o cliente.')
          setTipoMensagem('erro')
          return
        }

        const clienteSalvo = await resposta.json()

        setClientes([...clientes, clienteSalvo])

        setMensagem('Cliente cadastrado com sucesso!')
        setTipoMensagem('sucesso')
      }

      // Limpamos os campos depois de salvar
      setNome('')
      setEmail('')
      setIdade('')

      setClienteEditando(null)
      setMostrarFormulario(false)

    } catch (erro) {

      setMensagem('Erro de conexão com o servidor. Verifique se o backend está ligado.')
      setTipoMensagem('erro')

    } finally {
      setSalvando(false)
    }
  }

  // EXCLUINDO UM CLIENTE
async function excluirCliente(id) {

  setClienteExcluindo(id)

  try {

    const resposta = await fetch(`http://127.0.0.1:8000/clientes/${id}`, {
      method: 'DELETE'
    })

    if (!resposta.ok) {
      setMensagem('Não foi possível excluir o cliente.')
      setTipoMensagem('erro')
      return
    }

    // Remove o cliente da tabela depois da confirmação do backend
    setClientes(clientes.filter((cliente) => cliente.id !== id))

    setMensagem('Cliente excluído com sucesso!')
    setTipoMensagem('sucesso')

    setClienteParaExcluir(null)

  } catch (erro) {

    setMensagem('Erro de conexão com o servidor. Verifique se o backend está ligado.')
    setTipoMensagem('erro')

  } finally {
    setClienteExcluindo(null)
  }
}

  // EDITANDO UM CLIENTE
  function iniciarEdicao(cliente) {

    setClienteEditando(cliente.id)

    setNome(cliente.nome)
    setEmail(cliente.email)
    setIdade(String(cliente.idade))

    setMensagem('')
    setMostrarFormulario(true)
  }

  // PESQUISA DE CLIENTES
  const clientesFiltrados = clientes.filter((cliente) =>
    cliente.nome.toLowerCase().includes(busca.toLowerCase()) ||
    cliente.email.toLowerCase().includes(busca.toLowerCase())
  )

  // ORDENAÇÃO DOS CLIENTES
  const clientesOrdenados = [...clientesFiltrados]

  clientesOrdenados.sort((a, b) => {

    if (ordenacao === 'nome-az') {
      return a.nome.localeCompare(b.nome)
    }

    if (ordenacao === 'nome-za') {
      return b.nome.localeCompare(a.nome)
    }

    if (ordenacao === 'idade-menor') {
      return a.idade - b.idade
    }

    if (ordenacao === 'idade-maior') {
      return b.idade - a.idade
    }

    return 0
  })

  // PAGINAÇÃO
  const totalPaginas = Math.max(
    1,
    Math.ceil(clientesOrdenados.length / clientesPorPagina)
  )

  const indiceInicial = (paginaAtual - 1) * clientesPorPagina
  const indiceFinal = indiceInicial + clientesPorPagina

  const clientesPaginados = clientesOrdenados.slice(indiceInicial, indiceFinal)

  // Evitamos permanecer em uma página que não existe mais
  useEffect(() => {
    if (paginaAtual > totalPaginas) {
      setPaginaAtual(totalPaginas)
    }
  }, [paginaAtual, totalPaginas])

  // PARTE VISUAL DA APLICAÇÃO
  return (
    <div className="app">

      {/* Cabeçalho */}
      <header>
        <h1>Gestão de Clientes</h1>
        <p>Gerencie seus clientes de forma simples.</p>

        <nav className="navegacao-abas">

          <button
            type="button"
            className={abaAtiva === 'home' ? 'aba ativa' : 'aba'}
            onClick={() => setAbaAtiva('home')}
          >
            Home
          </button>

          <button
            type="button"
            className={abaAtiva === 'pesquisa' ? 'aba ativa' : 'aba'}
            onClick={() => setAbaAtiva('pesquisa')}
          >
            Pesquisa
          </button>

          <button
            type="button"
            className={abaAtiva === 'cadastro' ? 'aba ativa' : 'aba'}
            onClick={() => setAbaAtiva('cadastro')}
          >
            Cadastro
          </button>

        </nav>
      </header>

      <main>

        {/* Mensagem de sucesso ou erro */}
        {mensagem && (
          <div className={`mensagem ${tipoMensagem}`}>
            {mensagem}
          </div>
        )}

        {/* ABA HOME */}
        {abaAtiva === 'home' && (
          <section className="clientes tela-home">

            <h2>Bem-vindo ao Gestão de Clientes!</h2>

            <p>
              Organize e gerencie seus clientes em um só lugar.
              Escolha abaixo o que deseja fazer.
            </p>

            <div className="home-acoes">

              <button
                type="button"
                onClick={() => setAbaAtiva('pesquisa')}
              >
                Pesquisar clientes
              </button>

              <button
                type="button"
                onClick={() => setAbaAtiva('cadastro')}
              >
                Cadastrar clientes
              </button>

            </div>

          </section>
        )}

        {/* ABA PESQUISA */}
        {abaAtiva === 'pesquisa' && (
          <>

            <section className="clientes">

              {/* Campo de pesquisa */}
              <input
                className="campo-pesquisa"
                type="text"
                placeholder="Pesquisar por nome ou e-mail"
                value={busca}
                onChange={(evento) => setBusca(evento.target.value)}
              />

              {/* Seletor de ordenação */}
              <select
                className="campo-ordenacao"
                value={ordenacao}
                onChange={(evento) => setOrdenacao(evento.target.value)}
              >
                <option value="nome-az">Nome (A–Z)</option>
                <option value="nome-za">Nome (Z–A)</option>
                <option value="idade-menor">Menor idade</option>
                <option value="idade-maior">Maior idade</option>
              </select>

              <h2>Meus Clientes</h2>

            </section>

            {/* Tabela de clientes */}
            {carregando ? (
              <p>Carregando clientes...</p>
            ) : (
              <div
                key={paginaAtual}
                className={`transicao-pagina ${direcaoAnimacao}`}
              >
                <table>

                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Nome</th>
                      <th>E-mail</th>
                      <th>Idade</th>
                      <th>Ações</th>
                    </tr>
                  </thead>

                  <tbody>

                    {/* Verificamos se existem clientes cadastrados */}
                    {clientesPaginados.length === 0 ? (

                      <tr>
                        <td colSpan="5" style={{ textAlign: 'center', padding: '30px' }}>
                          Nenhum cliente encontrado.
                        </td>
                      </tr>

                    ) : (

                      clientesPaginados.map((cliente) => (

                        <tr key={cliente.id}>
                          <td>{cliente.id}</td>
                          <td>{cliente.nome}</td>
                          <td>{cliente.email}</td>
                          <td>{cliente.idade}</td>

                          <td>
                            <button
                              type="button"
                              onClick={() => iniciarEdicao(cliente)}
                            >
                              Editar
                            </button>

                            <button
                            type="button"
                            onClick={() => setClienteParaExcluir(cliente)}
                            disabled={clienteExcluindo !== null}
                          >
                            Excluir
                          </button>
                          </td>
                        </tr>

                      ))

                    )}

                  </tbody>

                </table>
              </div>
            )}

            {/* Navegação entre páginas */}
            <div className="paginacao">

              <button
                type="button"
                onClick={() => {
                  setDirecaoAnimacao('esquerda')
                  setPaginaAtual(paginaAtual - 1)
                }}
                disabled={paginaAtual === 1}
              >
                Anterior
              </button>

              <span>
                Página {paginaAtual} de {totalPaginas}
              </span>

              <button
                type="button"
                onClick={() => {
                  setDirecaoAnimacao('direita')
                  setPaginaAtual(paginaAtual + 1)
                }}
                disabled={paginaAtual === totalPaginas}
              >
                Próxima
              </button>

            </div>

          </>
        )}

        {/* ABA CADASTRO */}
        {abaAtiva === 'cadastro' && (
          <section className="clientes tela-cadastro">

            <h2>Cadastrar clientes</h2>

            <p>Cadastre novos clientes no sistema.</p>

            <button
              type="button"
              onClick={() => {
                setNome('')
                setEmail('')
                setIdade('')
                setClienteEditando(null)
                setMensagem('')
                setMostrarFormulario(true)
              }}
            >
              + Novo Cliente
            </button>

          </section>
        )}

        {/* MODAL DE CADASTRO E EDIÇÃO */}
        {mostrarFormulario && (
          <div
            className="modal-fundo"
            onClick={() => setMostrarFormulario(false)}
          >
            <div
              className="modal-conteudo"
              onClick={(evento) => evento.stopPropagation()}
            >

              <div className="modal-cabecalho">
                <h2>
                  {clienteEditando !== null ? 'Editar cliente' : 'Novo cliente'}
                </h2>

                <button
                  type="button"
                  className="modal-fechar"
                  onClick={() => setMostrarFormulario(false)}
                >
                  ×
                </button>
              </div>

              <form onSubmit={cadastrarCliente}>

                <div>
                  <label>Nome:</label>
                  <input
                    type="text"
                    value={nome}
                    onChange={(evento) => setNome(evento.target.value)}
                    placeholder="Digite o nome"
                    required
                    minLength={2}
                  />
                </div>

                <div>
                  <label>E-mail:</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(evento) => setEmail(evento.target.value)}
                    placeholder="Digite o e-mail"
                    required
                  />
                </div>

                <div>
                  <label>Idade:</label>
                  <input
                    type="number"
                    value={idade}
                    onChange={(evento) => setIdade(evento.target.value)}
                    placeholder="Digite a idade"
                    required
                    min="1"
                    step="1"
                  />
                </div>

                <div className="modal-acoes">

                  <button
                    type="button"
                    className="botao-cancelar"
                    onClick={() => setMostrarFormulario(false)}
                  >
                    Cancelar
                  </button>

                  <button type="submit" disabled={salvando}>
                    {salvando
                      ? (clienteEditando !== null ? 'Atualizando...' : 'Salvando...')
                      : (clienteEditando !== null ? 'Salvar alterações' : 'Cadastrar cliente')}
                  </button>

                </div>

              
              </form>
            </div>
          </div>
        )}

        {/* Modal de confirmação de exclusão */}
        {clienteParaExcluir !== null && (
          <div
            className="modal-fundo"
            onClick={() => setClienteParaExcluir(null)}
          >
            <div
              className="modal-conteudo"
              onClick={(evento) => evento.stopPropagation()}
            >
              <div className="modal-cabecalho">
                <h2>Confirmar exclusão</h2>

                <button
                  type="button"
                  className="modal-fechar"
                  onClick={() => setClienteParaExcluir(null)}
                >
                  ×
                </button>
              </div>

              <p>
                Tem certeza que deseja excluir o cliente{' '}
                <strong>{clienteParaExcluir.nome}</strong>?
                Essa ação não poderá ser desfeita.
              </p>

              <div className="modal-acoes">
                <button
                  type="button"
                  className="botao-cancelar"
                  onClick={() => setClienteParaExcluir(null)}
                  disabled={clienteExcluindo !== null}
                >
                  Cancelar
                </button>

                <button
                  type="button"
                  className="botao-excluir-confirmacao"
                  onClick={() => excluirCliente(clienteParaExcluir.id)}
                  disabled={clienteExcluindo !== null}
                >
                  {clienteExcluindo !== null ? 'Excluindo...' : 'Excluir cliente'}
                </button>
              </div>
            </div>
          </div>
        )}


      </main>

    </div>
  )
}

export default App
