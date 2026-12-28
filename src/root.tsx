import { useEffect, type ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from "react-router";
import "./estilos/fuentes.css";
import "./estilos/tokens.css";
import "./estilos/base.css";
import { idiomaDe } from "./idiomas/rutas";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang={idiomaDe(useLocation().pathname)}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#15183f" />
        <link rel="icon" type="image/svg+xml" href="/isotipo.svg" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const idioma = idiomaDe(useLocation().pathname);
  // La página de respaldo se genera en inglés, y al completarla React no corrige el atributo
  useEffect(() => { document.documentElement.lang = idioma; }, [idioma]);
  return <Outlet />;
}

/** Mientras carga queda el fondo noche, sin indicador. */
export function HydrateFallback() {
  return null;
}
