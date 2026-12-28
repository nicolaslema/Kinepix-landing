import { useEffect, useRef, useState } from "react";
import { Navigate, useParams, type MetaDescriptor } from "react-router";
import { metadatos } from "../../idiomas/metadatos";
import { buscarCapitulo, LISTA_CAPITULOS, ruta, type Capitulo } from "../../idiomas/rutas";
import { useIdioma } from "../../idiomas/useIdioma";
import { wiki } from "../../idiomas/wiki";
import { Enlace, Marco, unir } from "../../piezas";
import { Rico } from "../../piezas/Rico";
import { Link } from "react-router";
import { Codigo } from "./Codigo";
import { Demo } from "./Demo";
import { INICIAL, type Estado } from "./estado";
import s from "./wiki.module.css";

export function meta(args: { location: { pathname: string } }): MetaDescriptor[] {
  return metadatos(args);
}

const REPO = "https://github.com/nicolaslema/Kinepix/blob/main/";
const GRUPOS: Capitulo[][] = [
  ["elegir"],
  ["bucle", "fases", "celdas", "influencias", "mascaras", "efectos"],
  ["formas", "orden", "progreso", "fuerzas", "buffers"],
  ["calidad", "accesibilidad"]
];
const FUENTES: Record<Capitulo, string> = {
  elegir: "packages/gpu/README.md",
  bucle: "packages/core/src/core/GameLoop.ts",
  fases: "packages/core/src/core/Scheduler.ts",
  celdas: "packages/effects/src/entities/pixel-grid/internal/cell-buffer.ts",
  influencias: "packages/effects/src/influences/InfluenceManager.ts",
  mascaras: "packages/effects/src/entities/pixel-grid/internal/mask-state-machine.ts",
  efectos: "packages/effects/src/entities/pixel-grid/internal/effects/pipeline.ts",
  formas: "packages/gpu/src/shapes/voxels.ts",
  orden: "packages/gpu/src/shapes/pack.ts",
  progreso: "packages/gpu/src/gl/shaders/transition.ts",
  fuerzas: "packages/gpu/src/gl/shaders/simulate.ts",
  buffers: "packages/gpu/src/gl/simulation.ts",
  calidad: "packages/gpu/src/quality.ts",
  accesibilidad: "packages/gpu/src/PixelField.ts"
};

export default function PaginaWiki() {
  const { idioma } = useIdioma();
  const capitulo = buscarCapitulo(idioma, useParams().capitulo);
  return capitulo ? <Contenido capitulo={capitulo} /> : <Navigate to={ruta(idioma, "wiki")} replace />;
}

function Contenido({ capitulo }: { capitulo: Capitulo }) {
  const { idioma, t: c } = useIdioma();
  const { ui, capitulos } = wiki[idioma];
  const t = capitulos[capitulo];
  // Un solo estado para todos los capítulos: los valores se conservan al ir y volver
  const [estado, setEstado] = useState<Estado>(INICIAL);
  const cambiar = (parte: Partial<Estado>) => setEstado((e) => ({ ...e, ...parte }));

  const cuerpo = useRef<HTMLDivElement>(null);
  const anterior = useRef(capitulo);
  useEffect(() => {
    if (anterior.current === capitulo) return;
    anterior.current = capitulo;
    if (cuerpo.current && cuerpo.current.getBoundingClientRect().top < 0) cuerpo.current.scrollIntoView({ block: "start" });
  }, [capitulo]);

  const i = LISTA_CAPITULOS.indexOf(capitulo), n = LISTA_CAPITULOS.length;
  const previo = LISTA_CAPITULOS[(i + n - 1) % n], proximo = LISTA_CAPITULOS[(i + 1) % n];
  return (
    <Marco className="wiki">
      <main className={unir("contenedor", s.main)}>
        <nav aria-label="Wiki" className={s.indice}>
          {GRUPOS.map((grupo, g) => (
            <div key={g} className={unir("idx", s.grupo)}>
              <div className={s.grupoTitulo}>{ui.grupos[g]}</div>
              {grupo.map((x) => (
                <Link key={x} to={ruta(idioma, "wiki", x)} preventScrollReset aria-current={x === capitulo ? "page" : undefined} className={unir("b", s.capitulo)}>
                  {c.capitulos[x]}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div ref={cuerpo} className={s.cuerpo}>
          <article className={s.articulo}>
            <div className={s.encabezado}><h1 className="titulo">{t.titulo}</h1><p>{t.bajada}</p></div>
            <Demo capitulo={capitulo} estado={estado} cambiar={cambiar} />
            <div className={s.explicacion}>
              <div><h2 className={s.subtitulo}>{ui.hace}</h2>{t.hace.map((x) => <p key={x}><Rico>{x}</Rico></p>)}</div>
              <div><h2 className={s.subtitulo}>{ui.porque}</h2>{t.porque.map((x) => <p key={x}><Rico>{x}</Rico></p>)}</div>
            </div>
            <Codigo capitulo={capitulo} />
            {t.tablaTitulo && <h2 className={s.subtitulo}>{t.tablaTitulo}</h2>}
            {t.tabla && <div>{t.tabla.map(([k, v]) => <div key={k} className={s.fila}><span>{k}</span><span>{v}</span></div>)}</div>}
            <p className={s.fuente}><a href={REPO + FUENTES[capitulo]}>{FUENTES[capitulo]}</a></p>
          </article>
          <div className={s.pasos}>
            <Enlace tono="secundario" className={s.paso} to={ruta(idioma, "wiki", previo)} preventScrollReset>{ui.anterior(c.capitulos[previo])}</Enlace>
            <Enlace className={s.paso} to={ruta(idioma, "wiki", proximo)} preventScrollReset>{ui.siguiente(c.capitulos[proximo])}</Enlace>
          </div>
        </div>
      </main>
    </Marco>
  );
}
