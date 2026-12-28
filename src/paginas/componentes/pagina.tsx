import { useRef, useState, type ReactNode } from "react";
import { ejemplo } from "../../ejemplos";
import { componentes as en } from "../../idiomas/en/componentes";
import { componentes as es } from "../../idiomas/es/componentes";
import { ruta } from "../../idiomas/rutas";
import { useIdioma } from "../../idiomas/useIdioma";
import { EFECTOS, type Efecto } from "../../kinepix/efectos";
import { suave } from "../../kinepix/recorrido";
import { useDemo, type KX } from "../../kinepix/useDemo";
import { Boton, CajaCodigo, Copiar, Enlace, Franja, Lienzo, Marco, Pildora, estilos, unir, useActual } from "../../piezas";
import { Rico } from "../../piezas/Rico";
import s from "./componentes.module.css";

export { metadatos as meta } from "../../idiomas/metadatos";

type Textos = typeof es;
const TEXTOS = { es, en };
const COLORES = ["#5fe0e0", "#2f97b5", "#ff9452", "#ffe0a3"];
const BASE = { colors: COLORES, gap: 9, expandEase: 0.12, background: "#1b1e52" };

/** Opciones principales de cada efecto, con el valor que trae la librería. */
const VALORES: Record<Efecto, string> = {
  dissolve: "amount: 0.35, speed: 0.85",
  scanLineReveal: "speed: 80, bandWidth: 60",
  shockwaveBurst: "strength: 0.4, thickness: 32",
  paletteCycle: "speed: 0.45",
  waveWobble: "amplitude: 6, frequency: 0.02",
  magneticTrail: "radius: 90, lifetimeMs: 500",
  chromaticBreathing: "speed: 1",
  glitchRgbSplit: "radius: 70, jitterAmount: 4",
  gravityFallApart: "gravity: 0.0009, fallDurationMs: 650",
  constellationConnect: "radius: 140, linkDistance: 45",
  cursorSpotlight: "radius: 180, minOpacity: 0.12"
};
const FORMAS = { textShape: "texto", imageShape: "imagen", voxelShape: "maquina", fieldShape: "mar", shapeFromFunction: "galaxia" } as const;
type Forma = keyof typeof FORMAS;
const LISTA_FORMAS = Object.keys(FORMAS) as Forma[];

function Vistas({ t }: { t: Textos["piezas"] }): ReactNode[] {
  const nombres = t.lista.map((p) => p.demo);
  const texto = useDemo((el, kx) => kx.mountPublic(el, {
    ...BASE, label: nombres[0], text: { text: t.palabra, fontFamily: '"Pixelify Sans"', reveal: { mode: "typewriter", charsPerSecond: 2.5, loop: true } }
  }));
  const tarjeta = useRef<ReturnType<KX["mountPublic"]>>(null);
  const contenido = useDemo((el, kx) => (tarjeta.current = kx.mountPublic(el, {
    ...BASE, noise: { pattern: "perlin", strength: 0.35 }, hover: { radius: 100 }, ripple: { speed: 0.4 }
  })));
  const detras = useDemo((el, kx) => kx.mountPublic(el, {
    ...BASE, noise: { pattern: "waves", strength: 0.7 }, waveWobble: { amplitude: 9, frequency: 0.03 }
  }, "none"));
  const motor = useDemo((el, kx) => kx.mountEntity(el));
  const campo = useDemo((el, kx) => {
    const montado = kx.mountField(el, { count: 26000, background: "#1b1e52", shapes: [kx.word("PIXEL"), kx.scenes.galaxia()] });
    if (!montado) return null;
    let raf = 0, reloj = 0, antes = performance.now();
    const cuadro = (ahora: number) => {
      raf = requestAnimationFrame(cuadro);
      reloj += Math.min(0.05, (ahora - antes) / 1000);
      antes = ahora;
      if (kx.reduced()) return;
      const c = reloj % 11;
      montado.field.setProgress(c < 2.5 ? 0 : c < 5.5 ? suave((c - 2.5) / 3) : c < 8 ? 1 : 1 - suave((c - 8) / 3));
    };
    raf = requestAnimationFrame(cuadro);
    return { destroy() { cancelAnimationFrame(raf); montado.destroy(); } };
  });
  return [
    <Lienzo ref={texto} nombre={nombres[0]} />,
    <>
      <Lienzo ref={contenido} className={s.fondo} />
      <div className={s.tarjeta}><div className="px"><strong>{t.contenido}</strong><Boton tono="demo" bajo onClick={() => tarjeta.current?.ripple()}>{t.lanzar}</Boton></div></div>
    </>,
    <><Lienzo ref={detras} className={s.fondo} /><div className={s.encima}><div>{t.encima}</div></div></>,
    <Lienzo ref={motor} nombre={nombres[3]} />,
    <Lienzo ref={campo} nombre={nombres[4]} />
  ];
}

function Piezas({ t }: { t: Textos["piezas"] }) {
  const vistas = Vistas({ t });
  return t.lista.map((p, i) => (
    <article key={p.nombre} className={s.pieza}>
      <div className={unir("px", s.vista)}>{vistas[i]}</div>
      <div className={s.ficha}>
        <div className={s.nombre}><h3>{p.nombre}</h3><span>{p.paquete}</span></div>
        <p><Rico>{p.texto}</Rico></p>
        <div>{p.opciones.map(([o, uso]) => <div key={o} className={s.opcion}><span>{o}</span><span>{uso}</span></div>)}</div>
      </div>
    </article>
  ));
}

type NombrePreset = keyof Textos["presets"]["lista"];
function Preset({ nombre, t }: { nombre: NombrePreset; t: Textos["presets"] }) {
  const lienzo = useDemo((el, kx) => kx.mountPublic(el, {
    preset: nombre, colors: COLORES, gap: 9, background: "#15183f", noise: { pattern: "perlin", strength: 0.5 }
  }));
  const [texto, uso] = t.lista[nombre];
  return (
    <article className={s.item}>
      <div className={unir("px", s.preset)}><Lienzo ref={lienzo} nombre={t.demo(nombre)} /></div>
      <h3 className={s.codigoTitulo}>{nombre}</h3><p>{texto}</p><p className={s.uso}>{uso}</p>
    </article>
  );
}

function FichaEfecto({ id, t }: { id: Efecto; t: Textos["efectos"] }) {
  const lienzo = useDemo((el, kx) => kx.mountFx(el, id, "#15183f"));
  const [nombre, texto] = t.lista[id];
  return (
    <article className={s.item}>
      <div className={unir("px", s.efecto)}><Lienzo ref={lienzo} nombre={t.demo(nombre)} /></div>
      <div className={s.efectoNombre}><h3>{nombre}</h3><Copiar className={s.copiar} nombre={t.copiar(nombre)} texto={`${id}={{ ${VALORES[id]} }}`} /></div>
      <p>{texto}</p>
      <div className={s.valores}>{id}<br /><span>{VALORES[id]}</span></div>
    </article>
  );
}

function Formas({ t }: { t: Textos["formas"] }) {
  const { idioma } = useIdioma();
  const [forma, setForma] = useState<Forma>("textShape");
  const meta = useActual(LISTA_FORMAS.indexOf(forma));
  const lienzo = useDemo((el, kx) => {
    const montado = kx.mountField(el, { count: 50000, shapes: LISTA_FORMAS.map((f) => kx.scenes[FORMAS[f]]()), progress: meta.current });
    if (!montado) return null;
    let raf = 0, donde = meta.current, antes = performance.now();
    // El progreso viaja hasta la forma elegida pasando por las del medio
    const cuadro = (ahora: number) => {
      raf = requestAnimationFrame(cuadro);
      const dt = Math.min(0.05, (ahora - antes) / 1000), d = meta.current - donde;
      antes = ahora;
      if (!d) return;
      const paso = Math.max(0.6, Math.abs(d) * 1.1) * dt;
      donde = kx.reduced() || Math.abs(d) <= paso ? meta.current : donde + Math.sign(d) * paso;
      montado.field.setProgress(donde);
    };
    raf = requestAnimationFrame(cuadro);
    return { destroy() { cancelAnimationFrame(raf); montado.destroy(); } };
  });
  return (
    <>
      <div role="group" aria-label={t.grupo} className={s.tipos}>
        {LISTA_FORMAS.map((f) => <Pildora key={f} className={s.tipo} activa={f === forma} onClick={() => setForma(f)}>{f}</Pildora>)}
      </div>
      <div className={s.formas}>
        <div><div className={unir("px", s.forma)}><Lienzo ref={lienzo} nombre={t.demo} /></div><p>{t.textos[forma]}</p></div>
        <CajaCodigo archivo={t.archivo} codigo={ejemplo(idioma, `${forma}.ts`)} className={s.caja} />
      </div>
    </>
  );
}

export default function Componentes() {
  const { idioma } = useIdioma();
  const t = TEXTOS[idioma], h2 = estilos.tituloSeccion;
  return (
    <Marco>
      <main>
        <div className={unir("contenedor", s.intro)}>
          <h1 className={estilos.titulo}>{t.titulo}</h1>
          <p>{t.bajada}</p>
          <nav aria-label={t.enEstaPagina}>
            {Object.entries(t.enlaces).map(([id, nombre]) => <a key={id} href={`#${id}`} className={unir("px b b2", s.ancla)}>{nombre}</a>)}
          </nav>
        </div>
        <section className={unir("contenedor", s.piezas)}>
          <h2 id="react" className={h2}>{t.piezas.titulo}</h2>
          <Piezas t={t.piezas} />
        </section>
        <Franja a="#15183f" b="#23296b" />
        <section style={{ background: "#23296b" }}>
          <div className={unir("contenedor", s.seccion)}>
            <h2 id="presets" className={h2}>{t.presets.titulo}</h2>
            <p className={s.parrafo}>{t.presets.texto}</p>
            <div className={s.presets}>{(Object.keys(t.presets.lista) as NombrePreset[]).map((n) => <Preset key={n} nombre={n} t={t.presets} />)}</div>
          </div>
        </section>
        <Franja a="#23296b" b="#28408c" />
        <section style={{ background: "#28408c" }}>
          <div className={unir("contenedor", s.seccion)}>
            <h2 id="efectos" className={h2}>{t.efectos.titulo}</h2>
            <p className={s.parrafo}>{t.efectos.texto}</p>
            <div className={s.efectos}>
              {EFECTOS.map((id) => <FichaEfecto key={id} id={id} t={t.efectos} />)}
              <div className={s.combinar}><p>{t.efectos.combinar}</p><Enlace to={ruta(idioma, "playground")}>{t.efectos.abrir}</Enlace></div>
            </div>
          </div>
        </section>
        <Franja a="#28408c" b="#205488" />
        <section style={{ background: "#205488" }}>
          <div className={unir("contenedor", s.seccion)} style={{ gap: 32 }}><h2 id="formas" className={h2}>{t.formas.titulo}</h2><Formas t={t.formas} /></div>
        </section>
        <Franja a="#205488" b="#4cc7ac" />
        <section style={{ background: "#4cc7ac", color: "#15183f" }}>
          <div className={unir("contenedor", s.seccion)} style={{ gap: 32 }}>
            <h2 id="hooks" className={h2}>{t.hooks.titulo}</h2>
            <div>{t.hooks.lista.map(([n, texto]) => <div key={n} className={s.hook}><strong>{n}</strong><span>{texto}</span></div>)}</div>
          </div>
        </section>
      </main>
    </Marco>
  );
}
