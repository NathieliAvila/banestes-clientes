import { useState, useEffect } from 'react'
import { carregarDados } from './services/dadosService';
import type { DadosCarregados, Cliente } from './types'

import './App.css'
import ListaClientes from './components/ListaClientes';
import { filtrarClientes } from './utils/busca';
import DetalheCliente from './components/DetalheCliente';
import { contasDoCliente, agenciaDoCliente } from './utils/relacionamentos';
import FormularioCliente from './components/FormularioCliente';
import Layout from './components/Layout';

//Define quantos clientes serão mostrados por página. Manter constante evita repetir o número 10 no código.
const POR_PAGINA = 10;


function App() {

  const [dados, setDados] = useState<DadosCarregados | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  // Armazena o texto digitado pelo usuário no campo de busca.
  const [busca, setBusca] = useState("");

  // Controla qual página da lista está sendo exibida.
  const [pagina, setPagina] = useState(1);

  //Seleciona o Id do cliente ao clicar. Ao mudar de valor, carrega tela de detalhes.
  const [clienteSelecionadoId, setClienteSelecionadoId] = useState<string | null>(null);

  //Clientes que foram cadastrados pelo formulário.
  const [clientesCadastrados, setClientesCadastrados] = useState<Cliente[]>([]);

  const [cadastrando, setCadastrando] = useState(false);


  // useEffect executa o carregamento dos dados quando o componente é montado. Com [], o efeito roda uma vez.
  useEffect(() => {
    carregarDados().then(resultado => {
      setDados(resultado);
      if (resultado.avisos.length > 0) {
        console.warn("Avisos ao carregar dados:", resultado.avisos)
      }
    }).catch(e => {
      setErro(e instanceof Error ? e.message : "Erro desconhecido");
    }).finally(() => {
      setCarregando(false);
    });
  }, []);

  useEffect(() => {
    window.scroll(0, 0);
  }, [pagina, clienteSelecionadoId, cadastrando])

  //Enquanto dados estão sendo carregados, não exibe clientes.
  if (carregando) {
    return <Layout>
      <p className="estado" role='status'>Carregando dados...</p>
    </Layout>
  }
  //Se aconteceu algum erro, mostra a mensagem ao usuário.
  if (erro) {
    return (
      <Layout>
        <div className="estado" role='alert'>
          <p>{erro}</p>
          <button className="botao" onClick={() => window.location.reload()}>Tentar novamente</button>
        </div>
      </Layout>
    );
  }
  //Se não houver dados disponíveis, interrompe a renderização.
  if (!dados) {
    return null;
  }

  //Unifica a lista de clientes cadastrados pelo formulário e clientes registrados na planilha.
  const todosClientes = [...dados.clientes, ...clientesCadastrados];

  //Mostra clientes de acordo com o que foi digitado pelo usuário.
  const clientesFiltrados = filtrarClientes(todosClientes, busca);

  //find retorna o cliente que satisfaz a condição ou undefined.
  const clienteSelecionado = todosClientes.find(c => c.id === clienteSelecionadoId);

  //seleciona contas associadas ao cpf/cnpj do cliente selecionado.
  const contasDoSelecionado = clienteSelecionado ? contasDoCliente(dados.contas, clienteSelecionado.cpfCnpj) : [];

  const agenciaDoSelecionado = clienteSelecionado ? agenciaDoCliente(dados.agencias, clienteSelecionado.codigoAgencia) : undefined;

  //Paginação. Define quantidade de páginas e quais clientes mostrar em cada.
  const totalPaginas = Math.max(1, Math.ceil(clientesFiltrados.length / POR_PAGINA)); // max garante que mostre pelo menos uma página na interface.
  const inicio = (pagina - 1) * POR_PAGINA;
  const clientesDaPagina = clientesFiltrados.slice(inicio, inicio + POR_PAGINA);

  //Novo cliente cadastrado será guardado.
  function cadastrarCliente(novo: Cliente) {
    setClientesCadastrados([...clientesCadastrados, novo]);
    setBusca("");
    setPagina(Math.ceil((todosClientes.length + 1) / POR_PAGINA));
    setCadastrando(false);
  }

  //RENDERIZAÇÃO DA INTERFACE

  if (clienteSelecionado) {
    return (
      <Layout>
        <DetalheCliente cliente={clienteSelecionado} aoVoltar={() => setClienteSelecionadoId(null)} contas={contasDoSelecionado} agencia={agenciaDoSelecionado}
        />
      </Layout>
    );
  }

  if (cadastrando) {
    return (
      <Layout>
        <FormularioCliente
          agencias={dados.agencias}
          clientes={todosClientes}
          aoCadastrar={cadastrarCliente}
          aoCancelar={() => setCadastrando(false)}
        />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className='topo'>
        <h1>Clientes</h1>
        <button className='botao' onClick={() => setCadastrando(true)}>Novo cliente</button>
      </div>

      <div className="busca">
        <label htmlFor="busca">Buscar por nome ou CPF/CNPJ</label>
        <input id="busca" type="search" value={busca}
          onChange={evento => { setBusca(evento.target.value); setPagina(1) }} />
      </div>

      {clientesFiltrados.length === 0
        ? (<p className='estado' role='status'>Nenhum cliente encontrado</p>)
        : (<ListaClientes clientes={clientesDaPagina} aoSelecionar={setClienteSelecionadoId} />
        )}

      <div className='contador' aria-live='polite'>
        <span ><strong>{clientesFiltrados.length}</strong> clientes</span>
      </div>

      <nav className="paginacao" aria-label='Paginação'>
        <button className='botao' disabled={pagina === 1} onClick={() => setPagina(pagina - 1)}>Anterior</button>
        <p>Página {pagina} de {totalPaginas}</p>
        <button className='botao' disabled={pagina === totalPaginas} onClick={() => setPagina(pagina + 1)}>Próxima</button>
      </nav>
    </Layout>
  );
}

export default App
