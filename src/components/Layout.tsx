import { type ReactNode } from "react";

interface LayoutProps { children: ReactNode };

function Layout({ children }: LayoutProps) {
    return (
        <>
            <header className="cabecalho"><p className="marca">Sistema bancário</p></header>
            <main>{children}</main>
            <footer className="rodape">
                <div className="rodape-conteudo">
                    <p className="rodape-titulo">
                        Sistema bancário
                    </p>
                    <p>
                        Teste prático - Estágio Banestes 2027
                    </p>
                    <p>
                        Feito com React, TypeScript, React Hook Form e Zod.
                    </p>
                    <p>
                        <a href="https://github.com/NathieliAvila/banestes-clientes" target="_blank" rel="noreferrer">Repositório no GitHub<span className="sr-only"> (abre em nova aba)</span></a>
                    </p>
                    <p className="rodape-ano">© {new Date().getFullYear()}</p>
                </div>
            </footer>
        </>
    );
}

export default Layout;