import { useEffect, useRef, useState, useSyncExternalStore, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { equivalente, IDIOMAS, lugarDe, PAGINAS, ruta, type NombrePagina } from "../idiomas/rutas";
import { useIdioma } from "../idiomas/useIdioma";
import { copiar } from "../kinepix/copiar";
import { pintar } from "../kinepix/pintar";
import s from "./piezas.module.css";

export const estilos = s;
const REPO = "https://github.com/nicolaslema/Kinepix";
export const unir = (...clases: (string | false | undefined)[]) => clases.filter(Boolean).join(" ");

const TRAZOS = [
  "M0 0h8v28H0z", "M8 10h6v8H8z", "M14 6h6v5h-6zM14 17h6v5h-6z",
  "M20 1h6v5h-6zM20 22h6v5h-6zM29 0h4v4h-4zM29 24h4v4h-4zM34 9h2v2h-2z"
];
export function Isotipo({ colores = ["#5fe0e0", "#2f97b5", "#ffe0a3", "#ff9452"], ...resto }: { colores?: string[] } & ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 36 28" shapeRendering="crispEdges" {...resto}>
      {TRAZOS.map((d, i) => <path key={d} fill={colores[i]} d={d} />)}
    </svg>
  );
}

/** Falso mientras la página es igual al HTML generado, que no conoce los parámetros ni el ancla de la dirección. */
export const useHidratado = (): boolean => useSyncExternalStore(() => () => {}, () => true, () => false);

function Cabecera({ activa }: { activa?: NombrePagina }) {
  const { idioma, t } = useIdioma();
  const { pathname, search, hash } = useLocation();
  const resto = useHidratado() ? search + hash : "";
  return (
    <header className={s.cabecera}>
      <Link to={ruta(idioma, "inicio")} aria-label={t.marca} className={s.marca}>
        <Isotipo width="36" height="28" aria-hidden="true" />
        <span>Kinepix</span>
      </Link>
      <nav aria-label={t.principal} className={s.enlaces}>
        {PAGINAS.map((p) => (
          <Link key={p} to={ruta(idioma, p)} aria-current={p === activa ? "page" : undefined} className={s.enlace}>{t.paginas[p]}</Link>
        ))}
        <a href={REPO} className={s.externo}>GitHub</a>
        {/* No está en el diseño original: el verificador lo oculta para medir */}
        <ul aria-label={t.idioma} className={s.idiomas} data-nuevo>
          {IDIOMAS.map((i) => (
            <li key={i}>
              <Link to={equivalente(pathname + resto, i)} lang={i} hrefLang={i} aria-label={i === "es" ? "Español" : "English"}
                aria-current={i === idioma ? "true" : undefined} className={s.enlace} preventScrollReset>{i.toUpperCase()}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function Pie() {
  const { idioma, t } = useIdioma();
  return (
    <footer className={s.pie}>
      <Franja a="#ff9452" b="#ffe39a" />
      <div className={s.pieGrilla}>
        <div className={s.pieMarca}><div>Kinepix</div><p>{t.pie.lema}</p></div>
        <nav aria-label={t.pie.sitio} className={s.pieNav}>
          <div>{t.pie.sitio}</div>
          {PAGINAS.slice(1).map((p) => <Link key={p} to={ruta(idioma, p)}>{p === "sistema" ? t.pie.sistema : t.paginas[p]}</Link>)}
        </nav>
        <nav aria-label={t.pie.repositorio} className={s.pieNav}>
          <div>{t.pie.repositorio}</div>
          <a href={REPO}>{t.pie.codigo}</a>
          <a href={`${REPO}/blob/main/packages/gpu/README.md`}>{t.pie.guia("@kinepix/gpu")}</a>
          <a href={`${REPO}/blob/main/packages/react/README.md`}>{t.pie.guia("@kinepix/react")}</a>
          <a href={`${REPO}/blob/main/CHANGELOG.md`}>{t.pie.historial}</a>
        </nav>
      </div>
    </footer>
  );
}

export function Marco({ children, className, activa }: { children: ReactNode; className?: string; activa?: NombrePagina }) {
  const { pathname } = useLocation();
  return (
    <div className={unir("pagina", className)}>
      <Cabecera activa={activa ?? lugarDe(pathname)?.pagina} />
      {children}
      <Pie />
    </div>
  );
}

export const Franja = ({ a, b }: { a: string; b: string }) => (
  <div aria-hidden="true" className={s.franja} style={{ "--a": a, "--b": b } as CSSProperties} />
);

type Tono = "principal" | "secundario" | "demo";
interface Aspecto { tono?: Tono; bajo?: boolean }
const claseBoton = ({ tono = "principal", bajo }: Aspecto, extra?: string) =>
  unir("px b", tono === "secundario" ? "b2" : "b1", s.boton, tono === "secundario" && s.secundario, tono === "demo" && s.demo, bajo && s.bajo, extra);
export const Boton = ({ tono, bajo, className, ...resto }: Aspecto & ComponentProps<"button">) => (
  <button type="button" className={claseBoton({ tono, bajo }, className)} {...resto} />
);
export const Enlace = ({ tono, bajo, className, ...resto }: Aspecto & ComponentProps<typeof Link>) => (
  <Link className={claseBoton({ tono, bajo }, className)} {...resto} />
);

export const Pildora = ({ activa, className, ...resto }: { activa: boolean } & ComponentProps<"button">) => (
  <button type="button" className={unir("px b", s.pildora, className)} aria-pressed={activa} {...resto} />
);

export function Deslizador({ nombre, valor, mostrado, min, max, paso, alCambiar, className }: {
  nombre: string; valor: number; mostrado: string; min: number; max: number; paso: number; alCambiar(v: number): void; className?: string;
}) {
  return (
    <label className={unir(s.deslizador, className)}>
      <span><span>{nombre}</span><span>{mostrado}</span></span>
      <input type="range" min={min} max={max} step={paso} value={valor} onChange={(e) => alCambiar(Number(e.target.value))} />
    </label>
  );
}

export const Campo = ({ nombre, className, ...resto }: { nombre: string } & ComponentProps<"input">) => (
  <label className={unir(s.campo, className)}><span>{nombre}</span><input type="text" {...resto} /></label>
);

/** Canvas de una demo: con `nombre` se anuncia como imagen y sin él es decoración. */
export const Lienzo = ({ nombre, className, ...resto }: { nombre?: string } & ComponentProps<"canvas">) => (
  <canvas className={unir(s.lienzo, className)} {...(nombre ? { role: "img", "aria-label": nombre } : { "aria-hidden": true })} {...resto} />
);

/** Botón que copia y lo confirma. Vuelve a decir "Copiar" cuando cambia el texto. */
export function Copiar({ texto, className, nombre }: { texto: string; className?: string; nombre?: string }) {
  const { t } = useIdioma();
  const [copiado, setCopiado] = useState<string | null>(null);
  return (
    <button type="button" aria-label={nombre} className={unir("px b b2", s.codigoCopiar, className)} onClick={async () => setCopiado((await copiar(texto)) ? texto : null)}>
      {copiado === texto ? t.copiado : t.copiar}
    </button>
  );
}

export function CajaCodigo({ archivo, codigo, className, nombre, panel }: { archivo: string; codigo: string; className?: string; nombre?: string; panel?: boolean }) {
  const { t } = useIdioma();
  return (
    <div className={unir("px", s.codigo, panel && s.codigoPanel)}>
      <div className={s.codigoBarra}><span>{archivo}</span><Copiar texto={codigo} /></div>
      <div tabIndex={0} role="region" aria-label={nombre ?? t.codigo} className={unir(s.codigoTexto, className)}>
        {pintar(codigo).map((l) => <div key={l.n}>{l.tokens.map((k, i) => <span key={i} style={{ color: k.c }}>{k.t}</span>)}</div>)}
      </div>
    </div>
  );
}

/** Corre `aplicar` un momento después del último cambio, y no al montar. */
export function useRetraso(aplicar: () => void, ms: number, deps: unknown[]) {
  const primera = useRef(true);
  useEffect(() => {
    if (primera.current) { primera.current = false; return; }
    const id = setTimeout(aplicar, ms);
    return () => clearTimeout(id);
  }, deps);
}

/** Una ref con el último valor, para leerlo desde el motor en cada cuadro. */
export function useActual<T>(valor: T) {
  const ref = useRef(valor);
  ref.current = valor;
  return ref;
}
