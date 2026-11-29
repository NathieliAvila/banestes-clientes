import { cpfCnpjTemTamanhoValido } from "./conversores";
// A planilha possui alguns cpfCnpj com menos de 11 ou 14 números. Provavelmente os zeros à esquerda foram perdidos em algum momento. 

// Para não alterar diretamente os dados, decidi mudar apenas a exibição, mantendo os dados originais inalterados, mas com aviso sobre o tamanho.

//Formata CPF/CNPJ para exibição. O valor guardado continua o mesmo.
export function formatarCpfCnpj(digitos: string): string {
    if (digitos.length === 11) {
        return digitos.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
    }

    if (digitos.length === 14) {
        return digitos.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5");
    }

    //Caso haja um tamanho inválido, retorna como veio da planilha. 
    return digitos;
}

// Adiciona zeros à esquerda como uma sugestão de formatação para documentos com tamanho inválido. Não altera o dado original. 
export function sugerirDocumento(digitos: string): string | undefined {
    if (digitos.length === 0 || digitos.length > 14) return undefined;
    if (cpfCnpjTemTamanhoValido(digitos)) return undefined;
    const tamanho = digitos.length < 11 ? 11 : 14;
    return formatarCpfCnpj(digitos.padStart(tamanho, "0"));
}