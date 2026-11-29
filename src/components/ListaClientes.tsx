import type { Cliente } from "../types";
import { cpfCnpjTemTamanhoValido } from "../utils/conversores";
import { formatarCpfCnpj } from "../utils/documentos";
import { iniciais } from "../utils/formatacao";

//Define o que um componente de listagem precisa receber para exibir os clientes.
interface ListaClientesProps {
    clientes: Cliente[];
    aoSelecionar: (id: string) => void;
}

function ListaClientes({ clientes, aoSelecionar }: ListaClientesProps) {
    return (
        <ul className="lista-clientes">
            {clientes.map(cliente => (
                <li key={cliente.id}>
                    <button className="cartao-cliente" onClick={() => aoSelecionar(cliente.id)}>
                        <span className="avatar" aria-hidden="true">{iniciais(cliente.nome)}</span>
                        <span className="cartao-texto">
                            <strong className="cartao-nome">{cliente.nome}</strong>
                            <span className="cartao-documento">
                                <span>{formatarCpfCnpj(cliente.cpfCnpj)}</span>
                                {!cpfCnpjTemTamanhoValido(cliente.cpfCnpj) && (
                                    <span className="selo-alerta">Documento incompleto</span>
                                )}
                            </span>
                            <span className="cartao-email">{cliente.email}</span>
                        </span>
                        <svg className="seta" viewBox="0 0 24 24" width="20" height="20" fill="none"
                            stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                            strokeLinejoin="round" aria-hidden="true">
                            <polyline points="9 6 15 12 9 18" />
                        </svg>

                    </button>
                </li>
            ))}
        </ul>
    );
}

export default ListaClientes;