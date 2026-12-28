import { useState } from "react";
import { ejemplo } from "../../ejemplos";
import pesos from "../../generado/pesos.json";
import { inicio as en } from "../../idiomas/en/inicio";
import { inicio as es } from "../../idiomas/es/inicio";
import { ruta } from "../../idiomas/rutas";
import { useIdioma } from "../../idiomas/useIdioma";
import { suave } from "../../kinepix/recorrido";
import { useDemo } from "../../kinepix/useDemo";
import { CajaCodigo, Enlace, Franja, Lienzo, Marco, Pildora, unir } from "../../piezas";
import { Rico } from "../../piezas/Rico";
import { Portada } from "./Portada";
import s from "./inicio.module.css";

export { metadatos as meta } from "../../idiomas/metadatos";

const TEXTOS = { es, en };
const EJEMPLOS = ["instalar.sh", "tarjeta.tsx", "grilla.ts", "campo.ts"];

function Motores({ t }: { t: typeof es.motores }) {
  const grilla = useDemo((el, kx) => kx.mountGrid(el, {
    background: "#15183f", auto: "orbit",
    config: {
      colors: ["#5fe0e0", "#2f97b5", "#ff9452", "#ffe0a3"], gap: 10, expandEase: 0.12, breathSpeed: 1,
      organicNoise: { enabled: true, falloff: "none", pattern: "perlin", strength: 0.35 }, hoverEffects: { radius: 130 }, rippleEffects: { enabled: true, speed: 0.4 }
    }
  }));
  const campo = useDemo((el, kx) => {
    const montado = kx.mountField(el, { count: 24000, shapes: [kx.scenes.planeta(), kx.scenes.galaxia()] });
    if (!montado) return null;
    const inicio = performance.now();
    let raf = 0;
    const cuadro = (ahora: number) => {
      raf = requestAnimationFrame(cuadro);
      if (kx.reduced()) return;
      const c = ((ahora - inicio) / 1000) % 12;
      montado.field.setProgress(c < 3 ? 0 : c < 6 ? suave((c - 3) / 3) : c < 9 ? 1 : 1 - suave((c - 9) / 3));
    };
    raf = requestAnimationFrame(cuadro);
    return { destroy() { cancelAnimationFrame(raf); montado.destroy(); } };
  });
  return (
    <div className={s.motores}>
      {([[t.grilla, grilla], [t.campo, campo]] as const).map(([m, ref]) => (
        <article key={m.titulo} className={s.motor}>
          <div className={unir("px", s.vista)}><Lienzo ref={ref} /></div>
          <h3>{m.titulo}</h3>
          <p><Rico>{m.texto}</Rico></p>
          <dl>{t.filas.flatMap((f, i) => [<dt key={f}>{f}</dt>, <dd key={`${f}-v`}>{m.datos[i]}</dd>])}</dl>
        </article>
      ))}
    </div>
  );
}

function Viaje({ pasos }: { pasos: string[][] }) {
  const { t } = useIdioma();
  const lienzos = [
    useDemo((el, { sketches }) => sketches.surface(el, () => ({ all: false }))),
    useDemo((el, { sketches }) => sketches.flock(el, () => ({ packed: true }))),
    useDemo((el, { sketches }) => sketches.forces(el, () => ({ spring: 70, drag: 9.5, pointer: true, vectors: false, kick: 0 }))),
    useDemo((el, { sketches }) => sketches.pingpong(el, () => ({ slow: false }), t.dibujo))
  ];
  return (
    <ol className={s.pasos}>
      {pasos.map(([titulo, texto, nombre], i) => (
        <li key={titulo}><div className="px"><Lienzo ref={lienzos[i]} nombre={nombre} /></div><h3>{titulo}</h3><p>{texto}</p></li>
      ))}
    </ol>
  );
}

function Codigo({ t }: { t: typeof es.codigo }) {
  const { idioma } = useIdioma();
  const [i, setI] = useState(1);
  const [, archivo, nota] = t.pestanas[i];
  return (
    <div className={unir("contenedor", s.codigo)}>
      <div className={s.codigoTexto}>
        <h2 className={unir("titulo", s.h2)}>{t.titulo}</h2>
        <p>{t.texto}</p>
        <div className={s.pestanas}>
          {t.pestanas.map(([nombre], k) => <Pildora key={nombre} className={s.pestana} activa={k === i} onClick={() => setI(k)}>{nombre}</Pildora>)}
        </div>
        <p>{nota}</p>
      </div>
      <CajaCodigo archivo={archivo} nombre={t.nombre} codigo={ejemplo(idioma, EJEMPLOS[i])} className={s.caja} />
    </div>
  );
}

export default function Inicio() {
  const { idioma } = useIdioma();
  const t = TEXTOS[idioma];
  const kb = (n: number) => `${n.toLocaleString(idioma === "es" ? "es-AR" : "en-US", { minimumFractionDigits: 1 })} KB`;
  const h2 = unir("titulo", s.h2);
  return (
    <Marco className="inicio">
      <main>
        <section aria-label={t.presentacion}>
          <Portada t={t} />
          <div className={unir("contenedor", s.intro)}>
            <h1 className="titulo">{t.titulo}</h1>
            <div>
              <p>{t.bajada}</p>
              <div className={s.botones}>
                <Enlace to={ruta(idioma, "playground")}>{t.playground}</Enlace>
                <Enlace tono="secundario" to={ruta(idioma, "wiki")}>{t.comoFunciona}</Enlace>
              </div>
            </div>
          </div>
        </section>
        <Franja a="#15183f" b="#23296b" />
        <section style={{ background: "#23296b" }}>
          <div className={unir("contenedor", s.seccion)}>
            <h2 className={h2} style={{ maxWidth: "15em", textWrap: "balance" }}>{t.motores.titulo}</h2>
            <Motores t={t.motores} />
          </div>
        </section>
        <Franja a="#23296b" b="#28408c" />
        <section style={{ background: "#28408c" }}>
          <div className={unir("contenedor", s.seccion)}>
            <div className={s.viaje}><h2 className={h2}>{t.viaje.titulo}</h2><p>{t.viaje.texto}</p></div>
            <Viaje pasos={t.viaje.pasos} />
            <Enlace to={ruta(idioma, "wiki")} style={{ alignSelf: "flex-start" }}>{t.viaje.wiki}</Enlace>
          </div>
        </section>
        <Franja a="#28408c" b="#205488" />
        <section style={{ background: "#205488" }}><Codigo t={t.codigo} /></section>
        <Franja a="#205488" b="#4cc7ac" />
        <section style={{ background: "#4cc7ac", color: "#15183f" }}>
          <div className={unir("contenedor", s.seccion)} style={{ gap: 40 }}>
            <h2 className={h2} style={{ maxWidth: "14em", textWrap: "balance" }}>{t.paquetes.titulo}</h2>
            <div>
              {Object.entries(t.paquetes.lista).map(([paquete, texto]) => (
                <div key={paquete} className={s.paquete}><strong>{paquete}</strong><span>{texto}</span><span>{kb(pesos.pesos[paquete as keyof typeof pesos.pesos])}</span></div>
              ))}
            </div>
            <p style={{ margin: 0 }}>{t.paquetes.nota(pesos.version)}</p>
          </div>
        </section>
      </main>
    </Marco>
  );
}
