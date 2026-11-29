export function formatarData(data: Date): string {
    return data.toLocaleDateString("pt-BR");
}

export function formatarMoeda(valor: number): string {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

//Seleciona iniciais do cliente.
export function iniciais(nome: string): string {
    const partes = nome.trim().split(/\s+/);
    const primeira = partes[0][0];
    const ultima = partes.length > 1 ? partes[partes.length - 1][0] : "";
    return (primeira + ultima).toUpperCase();
}