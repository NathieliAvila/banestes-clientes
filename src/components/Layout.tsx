import { type ReactNode } from "react";

interface LayoutProps {children: ReactNode};

function Layout({children}: LayoutProps) {
    return (
        <>
        <header className="cabecalho"><p className="marca">Sistema bancário</p></header>
        {children}
        <footer className="rodape"></footer>
        </>
    )
}

export default Layout;