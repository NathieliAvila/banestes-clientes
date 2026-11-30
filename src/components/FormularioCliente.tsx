import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { clienteSchema } from "../schemas/clienteSchema";
import { ESTADOS_CIVIS } from "../utils/normalizacao";
import type { Agencia, Cliente } from "../types";
import type { DadosFormulario } from "../schemas/clienteSchema";
import { normalizarCpfCnpj } from "../utils/conversores";
import { dadosParaCliente, gerarProximoId } from "../utils/formulario";
import { useState } from "react";
import ResumoCadastro from "./ResumoCadastro";

//Define o que um componente de formulário precisa receber para cadastrar um novo cliente.
interface FormularioClienteProps {
    agencias: Agencia[];
    clientes: Cliente[];
    aoCadastrar: (cliente: Cliente) => void;
    aoCancelar: () => void;

}

function FormularioCliente({ agencias, clientes, aoCadastrar, aoCancelar }: FormularioClienteProps) {
    const { register, handleSubmit, getValues, formState: { errors }, setError, reset } = useForm<DadosFormulario>({ resolver: zodResolver(clienteSchema) });

    const [novoCliente, setNovoCliente] = useState<Cliente | null>(null);

    function aoVoltar() {
        const algoPreenchido = Object.values(getValues()).some(
            valor => typeof valor === "string" && valor.trim() !== ""
        );

        const pode = !algoPreenchido || window.confirm("Você preencheu alguns campos. Deseja descartar os dados e voltar?");
        if (pode) aoCancelar();
    }

    function aoEnviar(dados: DadosFormulario) {
        const documento = normalizarCpfCnpj(dados.cpfCnpj);
        const jaExisteDocumento = clientes.some(c => c.cpfCnpj === documento);

        const email = dados.email;
        const jaExisteEmail = clientes.some(cliente => cliente.email.trim().toLowerCase() === email.trim().toLowerCase())

        if (jaExisteDocumento && jaExisteEmail) {
            setError("cpfCnpj", { message: "Já existe um cliente com este CPF/CNPJ." });
            setError("email", { message: "Já existe um cliente com este email." });
            return;

        } else if (jaExisteDocumento) {
            setError("cpfCnpj", { message: "Já existe um cliente com este CPF/CNPJ." });
            return;

        } else if (jaExisteEmail) {
            setError("email", { message: "Já existe um cliente com este email." });
            return;
        }

        setNovoCliente(dadosParaCliente(dados, gerarProximoId(clientes)));
    }

    function confirmarCadastro() {
        if (novoCliente === null) return;
        aoCadastrar(novoCliente);
        reset();
    }

    return (
        //handleSubmit valida primeiro e depois chama a função aoEnviar.
        <>
            <button className="botao botao-secundario" type="button" onClick={aoVoltar}><span aria-hidden="true">← </span>Voltar</button>

            <h1>Novo cliente</h1>
            <form className="formulario" onSubmit={handleSubmit(aoEnviar)}>
                <div className="campo-formulario">
                    <label htmlFor="nome">Nome</label>
                    <input id="nome" {...register("nome")} />
                    {errors.nome && <p className="erro" role="alert">{errors.nome.message}</p>}
                </div>

                <div className="campo-formulario">
                    <label htmlFor="nomeSocial">Nome social (opcional): </label>
                    <input id="nomeSocial" {...register("nomeSocial")} />
                </div>

                <div className="campo-formulario">
                    <label htmlFor="dataNascimento">Data de nascimento: </label>
                    <input type="date" id="dataNascimento" {...register("dataNascimento")} />
                    {errors.dataNascimento && <p className="erro" role="alert">{errors.dataNascimento.message}</p>}
                </div>

                <div className="campo-formulario">
                    <label htmlFor="cpfCnpj">CPF/CNPJ: </label>
                    <input id="cpfCnpj" {...register("cpfCnpj")} />
                    {errors.cpfCnpj && <p className="erro" role="alert">{errors.cpfCnpj.message}</p>}
                </div>

                <div className="campo-formulario">
                    <label htmlFor="rg">RG (opcional): </label>
                    <input id="rg" {...register("rg")} />
                </div>

                <div className="campo-formulario">
                    <label htmlFor="email">E-mail</label>
                    <input id="email" {...register("email")} />
                    {errors.email && <p className="erro" role="alert">{errors.email.message}</p>}
                </div>

                <div className="campo-formulario campo-largo">
                    <label htmlFor="endereco">Endereço: </label>
                    <input id="endereco" {...register("endereco")} />
                    {errors.endereco && <p className="erro" role="alert">{errors.endereco.message}</p>}
                </div>

                <div className="campo-formulario">
                    <label htmlFor="rendaAnual">Renda anual: </label>
                    <input type="number" step="0.01" id="rendaAnual" {...register("rendaAnual")} />
                    {errors.rendaAnual && <p className="erro" role="alert">{errors.rendaAnual.message}</p>}
                </div>

                <div className="campo-formulario">
                    <label htmlFor="patrimonio">Patrimônio: </label>
                    <input type="number" step="0.01" id="patrimonio" {...register("patrimonio")} />
                    {errors.patrimonio && <p className="erro" role="alert">{errors.patrimonio.message}</p>}
                </div>

                <div className="campo-formulario">
                    <label htmlFor="estadoCivil">Estado civil: </label>
                    <select id="estadoCivil" {...register("estadoCivil")}>
                        <option value="">Selecione</option>
                        {ESTADOS_CIVIS.map(opcao => (
                            <option key={opcao} value={opcao}>{opcao}</option>
                        ))}
                    </select>
                    {errors.estadoCivil && <p className="erro" role="alert">{errors.estadoCivil.message}</p>}
                </div>

                <div className="campo-formulario">
                    <label htmlFor="codigoAgencia">Agência: </label>
                    <select id="codigoAgencia" {...register("codigoAgencia")}>
                        <option value="">Selecione</option>
                        {agencias.map(agencia =>
                        (<option key={agencia.id} value={agencia.codigo}>{agencia.codigo} - {agencia.nome}</option>
                        ))}
                    </select>
                    {errors.codigoAgencia && <p className="erro" role="alert">{errors.codigoAgencia.message}</p>}
                </div>

                <div className="botao-cadastro">
                    <button className="botao" type="submit">Cadastrar</button>
                </div>
            </form>

            {novoCliente && (
                <ResumoCadastro cliente={novoCliente}
                    nomeAgencia={agencias.find(a => a.codigo === novoCliente.codigoAgencia)?.nome ?? "Não informada"}
                    aoConfirmar={confirmarCadastro}
                    aoCorrigir={() => setNovoCliente(null)} 
                />
            )}
            <p className="dica">Os campos sem "(opcional)" são obrigatórios.</p>
        </>
    );
}
export default FormularioCliente;
