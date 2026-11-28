import type { Cliente } from "../types";
import type { DadosFormulario } from "../schemas/clienteSchema";
import { normalizarCpfCnpj, paraData, paraNumero, textoOpcional } from "./conversores";

//transforma os dados inseridos no formulário em um Cliente.
export function dadosParaCliente(dados: DadosFormulario, id: string): Cliente {
    return {
        id,
        cpfCnpj: normalizarCpfCnpj(dados.cpfCnpj),
        rg: textoOpcional(dados.rg),
        dataNascimento: paraData(dados.dataNascimento),
        nome: dados.nome.trim(),
        nomeSocial: textoOpcional(dados.nomeSocial),
        email: dados.email.trim(),
        endereco: dados.endereco.trim(),
        rendaAnual: paraNumero(dados.rendaAnual),
        patrimonio: paraNumero(dados.patrimonio),
        estadoCivil: dados.estadoCivil,
        codigoAgencia: paraNumero(dados.codigoAgencia)
    };
}

//Cria ID sequencial para novos usuários cadastrados. 
export function gerarProximoId(clientes: Cliente[]): string {
    const numeros = clientes.map(c => Number(c.id.replace(/\D/g, "")));
    const maior = Math.max(0, ...numeros);
    return `CLI-${String(maior + 1).padStart(3, "0")}`;
}