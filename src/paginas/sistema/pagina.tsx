import { useRef, useState, type ReactNode } from "react";
import { sistema as en } from "../../idiomas/en/sistema";
import { sistema as es } from "../../idiomas/es/sistema";
import { useIdioma } from "../../idiomas/useIdioma";
import { useDemo, type KX } from "../../kinepix/useDemo";
import { Boton, CajaCodigo, Campo, Deslizador, Franja, Isotipo, Lienzo, Marco, Pildora, estilos, unir, useActual, useRetraso } from "../../piezas";
import s from "./sistema.module.css";

export { metadatos as meta } from "../../idiomas/metadatos";

const TEXTOS = { es, en };
const CIELO = ["#15183f", "#23296b", "#28408c", "#205488", "#4cc7ac", "#ffe39a"];
const MUESTRAS = ["#5fe0e0", "#ff9452", "#ffe0a3", "#1b1e52", "#262b66", "#3d4594", "#fff6e6", "#b9bfe6"];
const LETRAS = [s.letra0, s.letra1, s.letra2, s.letra3, s.letra4];
const TOKENS = `:root {
  --cielo-noche: #15183f;
  --cielo-crepusculo: #23296b;
  --cielo-azul: #28408c;
  --cielo-petroleo: #205488;
  --cielo-turquesa: #4cc7ac;
  --cielo-sol: #ffe39a;

  --panel: #1b1e52;
  --control: #262b66;
  --linea: #3d4594;
  --tinta: #fff6e6;
  --tinta-suave: #b9bfe6;

  --cian: #5fe0e0;
  --naranja: #ff9452;
  --crema: #ffe0a3;

  --titulo: "Pixelify Sans", Outfit, sans-serif;
  --texto: Outfit, system-ui, sans-serif;
  --codigo: "JetBrains Mono", monospace;

  --esquina: 6px;
  --franja: 16px;
}`;

const configurar = (gap: number, text: string) => ({
  colors: ["#5fe0e0", "#2f97b5", "#ff9452", "#ffe0a3"], gap, expandEase: 0.12, breathSpeed: 1, hoverEffects: { radius: 70 },
  ...(text.trim() ? { textMask: { text, fontFamily: '"Pixelify Sans"', fontSize: Math.min(150, 620 / Math.max(3, text.length)) } } : {})
});

const Control = ({ titulo, texto, children }: { titulo: string; texto: string; children: ReactNode }) => (
  <div className={s.control}><h3>{titulo}</h3><div className={s.muestrario}>{children}</div><p>{texto}</p></div>
);

function Controles({ t }: { t: typeof es.controles }) {
  const [gap, setGap] = useState(10);
  const [texto, setTexto] = useState("PIXEL");
  const [opcion, setOpcion] = useState(1);
  const actual = useActual(configurar(gap, texto));
  const grilla = useRef<ReturnType<KX["mountGrid"]> | null>(null);
  const lienzo = useDemo((el, kx) => (grilla.current = kx.mountGrid(el, { config: actual.current })));
  useRetraso(() => grilla.current?.set({ config: actual.current }), 80, [gap, texto]);
  return (
    <div className={s.controles}>
      <Control {...t.botones}>
        <Boton>{t.botones.principal}</Boton><Boton tono="secundario">{t.botones.secundario}</Boton><Boton tono="demo">{t.botones.demo}</Boton>
      </Control>
      <Control {...t.estados}>
        <button type="button" className={unir("px b", estilos.boton)} style={{ background: "#ffe0a3" }}>{t.estados.pasar}</button>
        <button type="button" className={unir("px b", estilos.boton)} style={{ outline: "3px solid #ff9452", outlineOffset: -5 }}>{t.estados.foco}</button>
      </Control>
      <Control {...t.opciones}>
        <div role="group" aria-label={t.opciones.nombre} className={s.opciones}>
          {t.opciones.lista.map((o, i) => <Pildora key={o} activa={i === opcion} onClick={() => setOpcion(i)}>{o}</Pildora>)}
        </div>
      </Control>
      <Control {...t.deslizador}>
        <Deslizador className={s.entero} nombre={t.deslizador.nombre} valor={gap} mostrado={`${gap} px`} min={6} max={24} paso={1} alCambiar={setGap} />
      </Control>
      <Control {...t.campo}>
        <Campo className={s.entero} nombre={t.campo.nombre} value={texto} maxLength={14} onChange={(e) => setTexto(e.target.value)} />
      </Control>
      <Control {...t.demo}><div className={unir("px", s.lienzo)}><Lienzo ref={lienzo} /></div></Control>
    </div>
  );
}

export default function Sistema() {
  const { idioma, t: c } = useIdioma();
  const t = TEXTOS[idioma];
  const h2 = estilos.tituloSeccion;
  return (
    <Marco>
      <main>
        <div className={unir("contenedor", s.intro)}><h1 className={estilos.titulo}>{t.titulo}</h1><p>{t.bajada}</p></div>
        <section aria-label={t.cielo.nombre}>
          {t.cielo.tonos.map(([nombre, uso, contraste], i) => (
            <div key={nombre} className={s.tono} style={{ background: CIELO[i], color: i > 3 ? "#15183f" : "#fff6e6" }}>
              <strong>{nombre}</strong><code>{CIELO[i]}</code><span>{uso}</span><span>{(i > 3 ? t.cielo.noche : t.cielo.crema)(contraste)}</span>
            </div>
          ))}
        </section>
        <section className={unir("contenedor", s.seccion)}>
          <h2 id="color" className={h2}>{t.color.titulo}</h2>
          <p className={s.parrafo}>{t.color.texto}</p>
          <div className={s.muestras}>
            {t.color.muestras.map(([nombre, uso], i) => (
              <div key={nombre} className={s.muestra}>
                <div className={unir("px", s.mancha)} style={{ background: MUESTRAS[i] }} />
                <strong>{nombre}</strong><span className={estilos.mono}>{MUESTRAS[i]}</span><span>{uso}</span>
              </div>
            ))}
          </div>
        </section>
        <Franja a="#15183f" b="#23296b" />
        <section style={{ background: "#23296b" }}>
          <div className={unir("contenedor", s.seccion)} style={{ gap: 28 }}>
            <h2 id="tipografia" className={h2}>{t.tipografia.titulo}</h2>
            <div>
              {t.tipografia.filas.map(([muestra, dato, uso], i) => (
                <div key={dato} className={s.fila}><div><div className={LETRAS[i]}>{muestra}</div></div><div><div className={s.dato}>{dato}</div><div>{uso}</div></div></div>
              ))}
            </div>
          </div>
        </section>
        <Franja a="#23296b" b="#28408c" />
        <section style={{ background: "#28408c" }}>
          <div className={unir("contenedor", s.doble)}>
            <div className={s.columna}>
              <h2 id="espacio" className={h2}>{t.espacio.titulo}</h2>
              <div className={s.medidas}>{[6, 10, 16, 28, 44, 72, 88].map((n) => <div key={n}><span>{n} px</span><span style={{ width: n * 2 }} /></div>)}</div>
              <p>{t.espacio.texto}</p>
            </div>
            <div className={s.columna}>
              <h2 id="forma" className={h2}>{t.forma.titulo}</h2>
              <div className={unir("px", s.esquina)}>
                <svg width="150" height="100" viewBox="0 0 30 20" aria-hidden="true" shapeRendering="crispEdges">
                  <path fill="#5fe0e0" d="M2 0h28v20H0V2h2z" /><path fill="#ff9452" d="M0 0h2v2H0z" />
                </svg>
              </div>
              {t.forma.textos.map((x) => <p key={x}>{x}</p>)}
            </div>
          </div>
        </section>
        <Franja a="#28408c" b="#15183f" />
        <section className={unir("contenedor", s.seccion)} style={{ gap: 40 }}>
          <h2 id="controles" className={h2}>{t.controles.titulo}</h2>
          <Controles t={t.controles} />
        </section>
        <Franja a="#15183f" b="#205488" />
        <section style={{ background: "#205488" }}>
          <div className={unir("contenedor", s.doble)}>
            <div className={s.columna} style={{ gap: 22 }}>
              <h2 id="movimiento" className={h2}>{t.movimiento.titulo}</h2>
              {t.movimiento.textos.map((x) => <p key={x}>{x}</p>)}
            </div>
            <div className={s.columna} style={{ gap: 22 }}>
              <h2 id="marca" className={h2}>{t.marca.titulo}</h2>
              <div className={s.marcas}>
                <div className="px" style={{ background: "#15183f" }}><Isotipo width="144" height="112" role="img" aria-label={c.isotipo} /></div>
                <div className="px" style={{ background: "#ffe39a" }}>
                  <Isotipo width="144" height="112" role="img" aria-label={c.isotipo} colores={["#15183f", "#28408c", "#d9623f", "#15183f"]} />
                </div>
              </div>
              <p>{t.marca.texto}</p>
            </div>
          </div>
        </section>
        <Franja a="#205488" b="#4cc7ac" />
        <section style={{ background: "#4cc7ac", color: "#15183f" }}>
          <div className={unir("contenedor", s.tokens)}>
            <div className={s.columna} style={{ gap: 20 }}><h2 id="tokens" className={h2}>{t.tokens.titulo}</h2><p>{t.tokens.texto}</p></div>
            <div style={{ minWidth: 0 }}><CajaCodigo archivo="tokens.css" codigo={TOKENS} /></div>
          </div>
        </section>
      </main>
    </Marco>
  );
}
