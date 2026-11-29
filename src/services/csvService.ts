import Papa from "papaparse";

//faz uma requisição http à planilha.
export async function buscarCsv(url: string): Promise<string> {
    let resposta: Response;
    try {
        resposta = await fetch(url);
    } catch {
        throw new Error("Não foi possível conectar. Verifique sua internet e tente novamente.")
    }

    if (!resposta.ok) {
        throw new Error(`O servidor respondeu com o erro (HTTP ${resposta.status}). Tente novamente em alguns instantes.`);
    }
    return resposta.text();
}

//Lê, interpreta e converte arquivos CSV
export function parsearCsv(texto: string): Record<string, string>[] {
    const resultado = Papa.parse<Record<string, string>>(texto, {
        header: true,
        skipEmptyLines: true
    });
    return resultado.data;
}

