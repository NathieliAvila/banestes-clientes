import type { Cliente } from "../types";
import { cpfCnpjTemTamanhoValido } from "../utils/conversores";
import { formatarCpfCnpj } from "../utils/documentos";

//Define o que um componente de listagem precisa receber para exibir os clientes.
interface ListaClientesProps {
    clientes: Cliente[];
    aoSelecionar: (id: string) => void;
} 

function ListaClientes({clientes, aoSelecionar}: ListaClientesProps) {
    return (
        <ul className="lista-clientes">
            {clientes.map(cliente => (
                <li key={cliente.id}>
                    <button className="cartao-cliente" onClick={() => aoSelecionar(cliente.id)}>
                        <strong className="cartao-nome">{cliente.nome}</strong>
                        <span>{formatarCpfCnpj(cliente.cpfCnpj)}</span>
                        {!cpfCnpjTemTamanhoValido(cliente.cpfCnpj) && (
                            <span className="selo-alerta">Documento incompleto</span>
                        )}
                        <span>{cliente.email}</span>
                    </button>
                </li>
            ))}
        </ul>
    );
}

export default ListaClientes;