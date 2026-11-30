# Sistema bancário - Teste prático Estágio Banestes 2027

Teste prático do Estágio em TI. Aplicação web que lê clientes, contas e agências
de uma planilha Google (CSV), em tempo de execução, via Fetch API.

Site: https://banestes-clientes.vercel.app/

# Como rodar
1. `npm install`
2. `npm run dev` (desenvolvimento) ou `npm run build` (produção)

# Tecnologias
Vite, React, TypeScript, Papa Parse (CSV), React Hook Form e Zod.

# Funcionalidades
- Lista paginada (10 clientes por página) com busca por nome e CPF/CNPJ (ignora acentos e pontuação).
- Detalhes dos clientes com todos os dados, as contas e a agência.
- Cadastro com validação, id sequencial (CLI-101, CLI-102...) e resumo para conferência antes de confirmar. Salvo somente em memória e exibido na listagem até o recarregamento da página.
- Tratamento de erro de carregamento, com botão "Tentar novamente".

# Estrutura
components (telas), services (leitura e parsing do CSV), utils (normalização, busca, relacionamentos, formatação), schemas (validação Zod) e types (interfaces).

# Decisões técnicas
- Papa Parse em vez de parser manual: resolve vírgulas, aspas e quebras de linha dentro de campos.
- Normalização por linhas: uma linha inválida é ignorada e registrada nos avisos
  (console), sem derrubar o sistema.
- Promise.all: carrega as três abas de dados de uma vez. Se uma delas falhar, nada é exibido, para não mostrar dados incompletos.
- Ligações: cliente → agência pelo `codigo` (não pelo `id`); conta → cliente pelo `cpfCnpj`.
- Identificadores sempre como texto; datas criadas no fuso local e validadas.
- O formulário valida o texto e depois converte as respostas para `Cliente`, utilizando as funções de conversão.
- Cadastro: o formulário recusa CPF/CNPJ de tamanho inválido e duplicado (por CPF/CNPJ ou e-mail). Novos clientes entram no fim da lista, com a página indo até eles.
- Navegação por estado, sem rotas. 

# Acessibilidade
Rótulos ligados aos campos, navegação por teclado, foco visível, títulos hierárquicos,
erros anunciados (`role="alert"`), `<dialog>` nativo no resumo e `lang="pt-BR"`.
Lighthouse (acessibilidade): 100. Navegação adaptada até 500% de zoom.

## Situações inesperadas

### CPF/CNPJ com quantidade de dígitos inválida
8 clientes da planilha (CLI-011, 022, 044, 054, 064, 074, 084 e 094) têm
CPF/CNPJ com 8 a 10 dígitos, quando o esperado é 11 (CPF) ou 14 (CNPJ). Minha hipótese é que o
campo foi tratado como número em algum momento na entrada de dados ou na formatação da planilha e os zeros à esquerda se perderam. 

**O que o sistema faz**
- Mantém o valor original: não altera o dado e não descarta o cliente.
- Na lista, mostra o selo "Documento incompleto" ao lado do documento.
- No detalhe, mostra um aviso recolhível com a explicação e uma sugestão (zeros à esquerda), escrita como sugestão e **não altera o dado que veio da base de dados**.
- Documentos de tamanho válido são exibidos com pontuação; os inválidos, como vieram.
- Registra os avisos no console.
- No cadastro de novos clientes, o formulário **recusa** tamanho inválido: ali o dado é novo e a pessoa pode corrigir na hora.

**Alternativas consideradas**
1. *Completar com zeros automaticamente.* Descartada: um documento de 10 dígitos pode ser um CPF que perdeu 1 zero ou um CNPJ que perdeu 4, então eu estaria inventando um dado que passaria a parecer verdadeiro. Além disso, as contas são ligadas ao cliente pelo `cpfCnpj`, e alterar o valor mudaria quais contas aparecem para ele.
2. *Descartar os clientes.* Descartada: perderia clientes reais por um problema de formatação.
3. *Ignorar sem avisar.* Descartada: o problema ficaria invisível para quem usa o sistema.

**Em um sistema real:** eu confirmaria o número correto com o cliente ou com a área responsável e
corrigiria na origem, em vez de corrigir automaticamente no sistema.

## Outros casos
- CLI-021 com agência 9999, inexistente. O sistema mantém o cliente e mostra "Agência não encontrada (código 9999)".
- CNT-108 com CPF "0", sem cliente (conta órfã). Mantém e registra aviso. Não aparece no detalhe de nenhum cliente.
- 14 colunas sem nome na aba clientes. O Papa Parse as desconsidera. Os campos são lidos pelo nome
- RG "ISENTO" (clientes CNPJ). Exibido como está.
- Falha de rede ou erro HTTP. Mensagem amigável e botão "Tentar novamente".