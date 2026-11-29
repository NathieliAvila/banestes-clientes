import type { Agencia, Cliente, Conta } from "../types";
import { formatarCpfCnpj, sugerirDocumento } from "../utils/documentos";
import { formatarData, formatarMoeda } from "../utils/formatacao";

interface DetalheClienteProps {
    cliente: Cliente;
    aoVoltar: () => void;
    contas: Conta[];
    agencia?: Agencia;
};

const rotuloTipo: Record<Conta["tipo"], string> = {
    corrente: "Conta corrente",
    poupanca: "Conta poupança"
};

function DetalheCliente({ cliente, aoVoltar, contas, agencia }: DetalheClienteProps) {
    const sugestao = sugerirDocumento(cliente.cpfCnpj);
    return (
        <section className="detalhe">
            <button className="botao botao-secundario" onClick={aoVoltar}><span aria-hidden="true">←</span> Voltar</button>
            <h1>{cliente.nome}</h1>
            <h2>Dados pessoais</h2>

            <div className="cartao">
                <dl className="dados">
                    <div className="destaque">
                        <dt>Renda Anual:</dt>
                        <dd>{formatarMoeda(cliente.rendaAnual)}</dd>
                    </div>
                    <div className="destaque">
                        <dt>Patrimônio:</dt>
                        <dd>{formatarMoeda(cliente.patrimonio)}</dd>
                    </div>
                    <div>
                        <dt>Nome social</dt>
                        <dd>{cliente.nomeSocial ?? "Não informado"}</dd>
                    </div>
                    <div>
                        <dt>ID:</dt>
                        <dd>{cliente.id}</dd>
                    </div>
                    <div className={sugestao? "largo" : undefined}>
                        <dt>CPF/CNPJ:</dt>
                        <dd>{formatarCpfCnpj(cliente.cpfCnpj)}</dd>
                        {sugestao && (
                            <dd>
                                <details className="aviso">
                                    <summary><span aria-hidden="true">⚠</span> Documento fora do padrão</summary>
                                    <p>
                                        Este documento possui {cliente.cpfCnpj.length} dígitos. O tamanho esperado é de 11 dígitos para CPF ou 14 dígitos para CNPJ.
                                    </p>
                                    <p>
                                        Recomenda-se verificar se houve algum erro de digitação ou alguma inconsistência na base de dados, como a perda de zeros a esquerda. Se zeros a esquerda foram perdidos, um possível valor seria <strong>{sugestao}</strong>
                                    </p>
                                    <p>
                                        Para garantir a confiabilidade das informações, confirme o número correto diretamente com o cliente antes de realizar qualquer alteração.
                                    </p>
                                </details>
                            </dd>
                        )}
                    </div>
                    <div>
                        <dt>RG:</dt>
                        <dd>{cliente.rg ?? "Não informado"}</dd>
                    </div>
                    <div>
                        <dt>Data de nascimento:</dt>
                        <dd>{formatarData(cliente.dataNascimento)}</dd>
                    </div>
                    <div>
                        <dt>Estado civil:</dt>
                        <dd>{cliente.estadoCivil}</dd>
                    </div>
                    <div>
                        <dt>Email:</dt>
                        <dd>{cliente.email}</dd>
                    </div>
                    <div>
                        <dt>Endereço:</dt>
                        <dd>{cliente.endereco}</dd>
                    </div>
                    <div>
                        <dt>Código da agência:</dt>
                        <dd>{cliente.codigoAgencia}</dd>
                    </div>
                </dl>
            </div>


            <h2>Contas</h2>
            {contas.length === 0 ? (<p className="estado">Nenhuma conta</p>) : contas.map(conta => (
                (<div key={conta.id} className="cartao">
                    <h3>{rotuloTipo[conta.tipo]}</h3>
                    <dl className="dados">
                        <div>
                            <dt>Saldo:</dt>
                            <dd>{formatarMoeda(conta.saldo)}</dd>
                        </div>
                        <div>
                            <dt>Limite de crédito:</dt>
                            <dd>{formatarMoeda(conta.limiteCredito)}</dd>
                        </div>
                        <div>
                            <dt>Crédito disponível:</dt>
                            <dd>{formatarMoeda(conta.creditoDisponivel)}</dd>
                        </div>
                    </dl>
                </div>)
            ))}

            <h2>Agência</h2>
            {agencia === undefined ? (<p className="estado">Nenhuma agência com o código {cliente.codigoAgencia} encontrada.</p>) :
                (<div className="cartao">
                    <dl className="dados">
                        <div>
                            <dt>ID:</dt>
                            <dd>{agencia.id}</dd>
                        </div>
                        <div>
                            <dt>Código:</dt>
                            <dd>{agencia.codigo}</dd>
                        </div>
                        <div>
                            <dt>Nome:</dt>
                            <dd>{agencia.nome}</dd>
                        </div>
                        <div>
                            <dt>Endereço:</dt>
                            <dd>{agencia.endereco}</dd>
                        </div>
                    </dl>
                </div>)}
        </section>
    );

}

export default DetalheCliente;