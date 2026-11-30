import { useEffect, useRef } from "react";
import type { Cliente } from "../types";
import { formatarCpfCnpj } from "../utils/documentos";
import { formatarData, formatarMoeda } from "../utils/formatacao";

interface ResumoCadastroProps {
    cliente: Cliente;
    nomeAgencia: string;
    aoConfirmar: () => void;
    aoCorrigir: () => void;

}

function ResumoCadastro({ cliente, nomeAgencia, aoConfirmar, aoCorrigir }: ResumoCadastroProps) {
    const dialogoRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if (!dialogoRef.current?.open) dialogoRef.current?.showModal();
    }, []);

    const linhas: [string, string][] = [
        ["Nome", cliente.nome],
        ["Nome social", cliente.nomeSocial ?? "Não informado"],
        ["CPF/CNPJ", formatarCpfCnpj(cliente.cpfCnpj)],
        ["RG", cliente.rg ?? "Não informado"],
        ["Data de nascimento", formatarData(cliente.dataNascimento)],
        ["Estado civil", cliente.estadoCivil],
        ["E-mail", cliente.email],
        ["Endereço", cliente.endereco],
        ["Renda anual", formatarMoeda(cliente.rendaAnual)],
        ["Patrimônio", formatarMoeda(cliente.patrimonio)],
        ["Agência", nomeAgencia]

    ];

    return (
        <dialog ref={dialogoRef} className="dialogo" aria-labelledby="titulo-resumo" onClose={aoCorrigir}>
            <h2 id="titulo-resumo">Confira os dados</h2>
            <dl className="dados">
                {linhas.map(([rotulo, valor]) => (
                    <div key={rotulo}>
                        <dt>{rotulo}</dt>
                        <dd>{valor}</dd>
                    </div>
                ))}
            </dl>

            <div className="botao-cadastro">
                <button type="button" className="botao botao-secundario" onClick={() => dialogoRef.current?.close()}>Corrigir</button>
                <button type="button" className="botao" onClick={aoConfirmar}>Confirmar cadastro</button>
            </div>
        </dialog>
    );

}

export default ResumoCadastro;