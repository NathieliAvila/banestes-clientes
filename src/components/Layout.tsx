import { type ReactNode } from "react";

interface LayoutProps {children: ReactNode};

function Layout({children}: LayoutProps) {
    return (
        <>
        <header className="cabecalho"><p className="marca">Sistema bancário</p></header>
        <main>{children}</main>
        <footer className="rodape">
            <p>©{new Date().getFullYear()}</p>
        </footer>
        </>
    )
}

export default Layout;