import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Capitulo } from "../../idiomas/rutas";
import { useIdioma } from "../../idiomas/useIdioma";
import { wiki } from "../../idiomas/wiki";
import { EFECTOS } from "../../kinepix/efectos";
import { pideQuietud } from "../../kinepix/movimiento";
import { useDemo, useMotor, type KX } from "../../kinepix/useDemo";
import { Boton, Deslizador, Lienzo, Pildora, unir, useActual, useRetraso } from "../../piezas";
import { INFLUENCIAS, MODOS, type Estado } from "./estado";
import s from "./wiki.module.css";

interface Props { capitulo: Capitulo; estado: Estado; cambiar(parte: Partial<Estado>): void }
type Grilla = ReturnType<KX["mountGrid"]>;
type OpcionesGrilla = Parameters<KX["mountGrid"]>[1];

const COLORES = ["#5fe0e0", "#2f97b5", "#ff9452", "#ffe0a3"];
const PASOS = [1, 0.6, 0.35, 0.2];
const PEDIDOS = 80_000;
const ALTOS: Partial<Record<Capitulo, number>> = { bucle: 380, celdas: 360, progreso: 380, fuerzas: 440, buffers: 360 };

/* ---------------------------------------------------------------- controles */
const Controles = ({ children }: { children: ReactNode }) => <div className={unir("px", s.controles)}>{children}</div>;

function Eleccion<T extends string | number | boolean>({ nombre, valor, opciones, elegir }: {
  nombre: string; valor: T; opciones: readonly (readonly [T, string])[]; elegir(v: T): void;
}) {
  return (
    <div role="group" aria-label={nombre} className={s.eleccion}>
      <span>{nombre}</span>
      <div>{opciones.map(([v, texto]) => <Pildora key={String(v)} activa={v === valor} onClick={() => elegir(v)}>{texto}</Pildora>)}</div>
    </div>
  );
}

function Varias<K extends string>({ nombre, valor, opciones, cambiar }: {
  nombre: string; valor: Partial<Record<K, boolean>>; opciones: readonly (readonly [K, string])[]; cambiar(v: Partial<Record<K, boolean>>): void;
}) {
  return (
    <div role="group" aria-label={nombre} className={s.eleccion}>
      <span>{nombre}</span>
      <div>{opciones.map(([k, texto]) => <Pildora key={k} activa={!!valor[k]} onClick={() => cambiar({ ...valor, [k]: !valor[k] })}>{texto}</Pildora>)}</div>
    </div>
  );
}

const Accion = ({ children, onClick }: { children: string; onClick(): void }) => <Boton tono="demo" bajo onClick={onClick}>{children}</Boton>;

function Rango({ nombre, valor, min, max, paso, unidad = "", alCambiar }: {
  nombre: string; valor: number; min: number; max: number; paso: number; unidad?: string; alCambiar(v: number): void;
}) {
  const { idioma } = useIdioma();
  const mostrado = (idioma === "es" ? String(valor).replace(".", ",") : String(valor)) + unidad;
  return <Deslizador className={s.rango} nombre={nombre} valor={valor} mostrado={mostrado} min={min} max={max} paso={paso} alCambiar={alCambiar} />;
}

const Marco = ({ alto, children }: { alto: number; children: ReactNode }) => <div className={unir("px", s.lienzo)} style={{ height: alto }}>{children}</div>;

/* ---------------------------------------------------------------- demos */
/** Configuración de los capítulos que usan una grilla. */
function configurar(kx: KX, capitulo: Capitulo, e: Estado, ancho: number, textos: string[]): OpcionesGrilla {
  const base = { colors: COLORES, gap: 10, expandEase: 0.12, breathSpeed: 1 };
  const textura = (strength: number) => ({ enabled: true, falloff: "none" as const, pattern: "perlin" as const, strength });
  if (capitulo === "celdas") {
    return { config: { ...base, gap: 30, organicNoise: textura(0.55), hoverEffects: { radius: 150, magnetic: { enabled: true, strength: 2, radius: 170 } } } };
  }
  if (capitulo === "influencias") {
    const { hover, ripple, organic, iman } = e.inf;
    return {
      influences: { hover: hover || iman, ripple },
      config: {
        ...base, ...(organic ? { organicNoise: textura(0.5) } : {}), rippleEffects: { enabled: ripple, speed: 0.45 },
        hoverEffects: { radius: 130, strength: hover ? 1 : 0, magnetic: { enabled: iman, strength: 2.4, radius: 170 } }
      }
    };
  }
  if (capitulo === "mascaras") {
    const items = textos.map((text, i) => ({
      type: "text" as const, id: `t${i}`, text, fontFamily: '"Pixelify Sans"', fontSize: Math.min(270, ancho / 3.3)
    }));
    return {
      auto: "none",
      config: { ...base, gap: 9, expandEase: 0.3, maskTimeline: { enabled: true, loop: true, defaultHoldMs: 1100, defaultTransition: { mode: e.modo, durationMs: e.dur }, items } }
    };
  }
  if (capitulo === "efectos") {
    const cae = !!e.fx.gravityFallApart;
    return {
      auto: e.fx.shockwaveBurst || e.fx.glitchRgbSplit ? "tap" : "orbit",
      influences: { hover: cae, ripple: false },
      config: {
        ...base, ...(cae ? { hoverEffects: { radius: 90 } } : { organicNoise: textura(0.7) }),
        effects: Object.fromEntries(EFECTOS.filter((id) => e.fx[id]).map((id) => [id, kx.fxDemos[id].fx]))
      }
    };
  }
  return { config: { ...base, organicNoise: textura(0.35), hoverEffects: { radius: 130 } } };
}

/** Grilla de un capítulo. Los cambios se aplican sobre la misma, sin volver a montarla. */
function DemoGrilla({ capitulo, estado, nombre, alListo }: { capitulo: Capitulo; estado: Estado; nombre?: string; alListo?(g: Grilla | null): void }) {
  const { idioma } = useIdioma();
  const actual = useActual(estado);
  const montada = useRef<{ grilla: Grilla; opciones(): OpcionesGrilla } | null>(null);
  const lienzo = useDemo((el, kx) => {
    const opciones = () => configurar(kx, capitulo, actual.current, el.clientWidth, wiki[idioma].ui.mascaras.textos);
    const grilla = kx.mountGrid(el, opciones());
    montada.current = { grilla, opciones };
    alListo?.(grilla);
    return { destroy() { montada.current = null; alListo?.(null); grilla.destroy(); } };
  });
  useRetraso(() => {
    if (!montada.current) return;
    const { grilla, opciones } = montada.current;
    grilla.set({ auto: "orbit", influences: undefined, ...opciones() });
  }, 60, [estado.inf, estado.modo, estado.dur, estado.fx]);
  return <Marco alto={ALTOS[capitulo] ?? 400}><Lienzo ref={lienzo} nombre={nombre} /></Marco>;
}

const DIBUJOS = ["bucle", "formas", "orden", "progreso", "fuerzas", "buffers"] as const;
type Dibujo = (typeof DIBUJOS)[number];
const esDibujo = (c: Capitulo): c is Dibujo => (DIBUJOS as readonly string[]).includes(c);

function DemoDibujo({ capitulo, estado, nombre }: { capitulo: Dibujo; estado: Estado; nombre?: string }) {
  const { t } = useIdioma();
  const actual = useActual(estado);
  const dibujo = useRef<{ poke(): void } | null>(null);
  const lienzo = useDemo((el, { sketches }) => {
    const e = () => actual.current;
    const montar = {
      bucle: () => sketches.fixedStep(el, () => ({ fps: e().fps, step: 1000 / { low: 45, medium: 60, high: 75 }[e().calidad] }), t.dibujo),
      formas: () => sketches.surface(el, () => ({ all: e().todos })),
      orden: () => sketches.flock(el, () => ({ packed: e().packed })),
      progreso: () => sketches.stagger(el, () => ({ p: e().p }), t.dibujo),
      fuerzas: () => sketches.forces(el, () => ({ spring: e().spring, drag: e().drag, vectors: e().vectors, kick: e().kick, pointer: true })),
      buffers: () => sketches.pingpong(el, () => ({ slow: e().slow }), t.dibujo)
    }[capitulo];
    return (dibujo.current = montar());
  });
  // Con movimiento reducido el dibujo no se repite solo
  useEffect(() => { if (pideQuietud()) dibujo.current?.poke(); }, [estado]);
  return <Marco alto={ALTOS[capitulo] ?? 400}><Lienzo ref={lienzo} nombre={nombre} /></Marco>;
}

function DemoCampo({ estado, nombre, solo }: { estado: Estado; nombre?: string; solo: boolean }) {
  const actual = useActual(estado);
  const lienzo = useDemo((el, kx) => {
    const campo = kx.mountField(el, {
      count: 30000, background: "#1b1e52", shapes: [kx.scenes.planeta(), kx.scenes.mar(), kx.scenes.galaxia()],
      progress: solo ? 0 : actual.current.forma, ...(!solo && actual.current.reducido ? { reducedMotion: "always" as const } : {})
    });
    if (!campo) return null;
    let donde = solo ? 0 : actual.current.forma, raf = 0;
    const inicio = performance.now();
    let antes = inicio;
    const cuadro = (ahora: number) => {
      raf = requestAnimationFrame(cuadro);
      const dt = Math.min(0.05, (ahora - antes) / 1000);
      antes = ahora;
      if (solo) {
        if (kx.reduced()) return;
        const c = ((ahora - inicio) / 3600) % 4, v = c < 2 ? c : 4 - c, f = v % 1;
        campo.field.setProgress(Math.floor(v) + f * f * (3 - 2 * f));
        return;
      }
      const { forma, reducido } = actual.current, d = forma - donde;
      if (!d) return;
      donde = reducido || kx.reduced() || Math.abs(d) < dt * 0.5 ? forma : donde + Math.sign(d) * Math.max(0.5, Math.abs(d) * 0.8) * dt;
      campo.field.setProgress(donde);
    };
    raf = requestAnimationFrame(cuadro);
    return { destroy() { cancelAnimationFrame(raf); campo.destroy(); } };
  });
  return <Marco alto={400}><Lienzo ref={lienzo} nombre={nombre} /></Marco>;
}

/* ---------------------------------------------------------------- capítulos con más lógica */
function Fases({ estado, cambiar }: Omit<Props, "capitulo">) {
  const { idioma, t } = useIdioma();
  const { ui } = wiki[idioma];
  useEffect(() => { if (pideQuietud()) cambiar({ faseAuto: false }); }, []);
  useEffect(() => {
    if (!estado.faseAuto) return;
    const id = setTimeout(() => cambiar({ fase: (estado.fase + 1) % ui.fases.length }), 1100);
    return () => clearTimeout(id);
  }, [estado.faseAuto, estado.fase]);
  return (
    <div className={s.demo}>
      <div className={s.casillas}>
        {ui.fases.map(([nombre], k) => {
          const activa = k === estado.fase, escena = k === 2 || k === 6;
          return (
            <button key={nombre} type="button" className={unir("px b", s.fase)} aria-pressed={activa} onClick={() => cambiar({ fase: k, faseAuto: false })}
              style={{ background: activa ? "#5fe0e0" : escena ? "#15183f" : k < 4 ? "#262b66" : "#28408c", color: activa ? "#15183f" : escena ? "#b9bfe6" : "#fff6e6" }}>
              {nombre}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className={s.faseTexto}>{ui.fases[estado.fase][1]}</p>
      <Controles><Accion onClick={() => cambiar({ faseAuto: !estado.faseAuto })}>{estado.faseAuto ? t.pausar : t.reproducir}</Accion></Controles>
    </div>
  );
}

function Celdas({ estado, nombre }: { estado: Estado; nombre?: string }) {
  const { idioma } = useIdioma();
  const [celda, setCelda] = useState<ReturnType<Grilla["cell"]>>(null);
  const grilla = useRef<Grilla | null>(null);
  useEffect(() => {
    const id = setInterval(() => setCelda(grilla.current?.cell() ?? null), 120);
    return () => clearInterval(id);
  }, []);
  const num = (v: number) => {
    const texto = (Math.abs(v) < 0.005 ? 0 : v).toFixed(2);
    return idioma === "es" ? texto.replace(".", ",") : texto;
  };
  const datos: [string, string | number][] = celda
    ? [["x", celda.x], ["y", celda.y], ["size", num(celda.size)], ["targetSize", num(celda.targetSize)], ["offsetX", num(celda.offsetX)], ["offsetY", num(celda.offsetY)], ["opacity", num(celda.opacity)], ["color", celda.color]]
    : ["x", "y", "size", "targetSize", "offsetX", "offsetY", "opacity", "color"].map((k) => [k, 0]);
  return (
    <div className={s.demo}>
      <DemoGrilla capitulo="celdas" estado={estado} nombre={nombre} alListo={(g) => { grilla.current = g; }} />
      <dl className={s.casillas}>
        {datos.map(([k, v]) => (
          <div key={k} className={unir("px", s.dato)}>
            <dt>{k}</dt>
            <dd><span aria-hidden="true" style={k === "color" && celda ? { width: 18, background: celda.color } : { width: 0 }} />{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Calidad({ estado, cambiar }: Omit<Props, "capitulo">) {
  const { idioma } = useIdioma();
  const t = wiki[idioma].ui.calidad;
  const numero = (n: number) => n.toLocaleString(idioma === "es" ? "es-AR" : "en-US");
  const actual = useActual(estado);
  const [vuelta, setVuelta] = useState(0);
  const [{ nivel, texto }, mostrar] = useState({ nivel: 0, texto: t.midiendo });
  useMotor(({ QualityController }) => {
    const control = new QualityController(PEDIDOS, true);
    let nivel = 0, bajas = 0, primera = true, fin = false;
    mostrar({ nivel, texto: t.midiendo });
    const id = setInterval(() => {
      if (fin) return;
      const { qFps, causa } = actual.current;
      const fps = Math.min(60, causa === "placa" ? qFps / PASOS[nivel] : qFps), f = Math.round(fps), n = control.update(fps);
      if (primera) { primera = false; mostrar({ nivel, texto: t.primera(f) }); return; }
      if (n === null) {
        bajas = fps < 45 ? bajas + 1 : 0;
        mostrar({ nivel, texto: bajas === 0 ? t.bien(f) : bajas >= 3 ? t.minimo(f) : t.baja(f, bajas) });
        return;
      }
      const nuevo = PASOS.findIndex((x) => Math.floor(PEDIDOS * x) === n);
      bajas = 0; primera = true; control.settle();
      fin = nuevo < nivel;
      mostrar({ nivel: nuevo, texto: (fin ? t.vuelve : t.pasa)(numero(n)) });
      nivel = nuevo;
    }, 900);
    return { destroy: () => clearInterval(id) };
  }, [vuelta]);
  return (
    <div className={s.demo}>
      <div className={unir("px", s.niveles)}>
        {PASOS.map((x, k) => (
          <div key={x} className={s.nivel} data-activo={k === nivel}><span>{numero(PEDIDOS * x)}</span><span style={{ width: `${x * 100}%` }} /></div>
        ))}
        <p aria-live="polite">{texto}</p>
      </div>
      <Controles>
        <Rango nombre={t.velocidad} valor={estado.qFps} min={8} max={60} paso={1} unidad=" fps" alCambiar={(qFps) => cambiar({ qFps })} />
        <Eleccion nombre={t.causa} valor={estado.causa} opciones={[["placa", t.placa], ["otra", t.otra]]} elegir={(causa) => cambiar({ causa })} />
        <Accion onClick={() => setVuelta(vuelta + 1)}>{t.medir}</Accion>
      </Controles>
    </div>
  );
}

/** Demo y controles de un capítulo. Sólo está montada la del capítulo abierto. */
export function Demo({ capitulo, estado: e, cambiar }: Props) {
  const { idioma, t } = useIdioma();
  const { ui, capitulos } = wiki[idioma];
  const nombre = capitulos[capitulo].demo;
  const grilla = useRef<Grilla | null>(null);
  const alListo = (g: Grilla | null) => { grilla.current = g; };

  if (capitulo === "fases") return <Fases estado={e} cambiar={cambiar} />;
  if (capitulo === "celdas") return <Celdas estado={e} nombre={nombre} />;
  if (capitulo === "calidad") return <Calidad estado={e} cambiar={cambiar} />;

  const demo = esDibujo(capitulo) ? <DemoDibujo key={capitulo} capitulo={capitulo} estado={e} nombre={nombre} />
    : capitulo === "accesibilidad" ? <DemoCampo key={`accesibilidad-${e.reducido}`} estado={e} nombre={nombre} solo={false} />
    : capitulo === "elegir" && e.viaja ? <DemoCampo key="campo" estado={e} nombre={ui.demoCampo} solo />
    : <DemoGrilla key={capitulo} capitulo={capitulo} estado={e} nombre={nombre} alListo={alListo} />;

  const controles: Record<typeof capitulo, () => ReactNode> = {
    elegir: () => (
      <>
        <Eleccion nombre={ui.elegir.pixeles[0]} valor={e.viaja} opciones={[[false, ui.elegir.pixeles[1]], [true, ui.elegir.pixeles[2]]]} elegir={(viaja) => cambiar({ viaja })} />
        <Eleccion nombre={ui.elegir.pagina[0]} valor={e.varios} opciones={[[true, ui.elegir.pagina[1]], [false, ui.elegir.pagina[2]]]} elegir={(varios) => cambiar({ varios })} />
      </>
    ),
    bucle: () => (
      <>
        <Rango nombre={ui.bucle.velocidad} valor={e.fps} min={20} max={165} paso={1} unidad=" Hz" alCambiar={(fps) => cambiar({ fps })} />
        <Eleccion nombre={ui.bucle.calidad} valor={e.calidad} opciones={[["low", "low"], ["medium", "medium"], ["high", "high"]]} elegir={(calidad) => cambiar({ calidad })} />
      </>
    ),
    influencias: () => (
      <>
        <Varias nombre={ui.influencias.activas} valor={e.inf} opciones={INFLUENCIAS.map((k, i) => [k, ui.influencias.lista[i]] as const)} cambiar={(inf) => cambiar({ inf: inf as Estado["inf"] })} />
        <Accion onClick={() => grilla.current?.ripple()}>{ui.lanzar}</Accion>
      </>
    ),
    mascaras: () => (
      <>
        <Eleccion nombre={ui.mascaras.transicion} valor={e.modo} opciones={MODOS.map((m) => [m, m] as const)} elegir={(modo) => cambiar({ modo })} />
        <Rango nombre={ui.mascaras.duracion} valor={e.dur} min={300} max={3000} paso={100} unidad=" ms" alCambiar={(dur) => cambiar({ dur })} />
        <Accion onClick={() => {
          if (e.tlPlay) grilla.current?.effect.pauseMaskTimeline(); else grilla.current?.effect.playMaskTimeline();
          cambiar({ tlPlay: !e.tlPlay });
        }}>{e.tlPlay ? t.pausar : t.reproducir}</Accion>
      </>
    ),
    efectos: () => <Varias nombre={ui.efectos.cadena} valor={e.fx} opciones={EFECTOS.map((k, i) => [k, `${i + 1} ${ui.efectos.lista[i]}`] as const)} cambiar={(fx) => cambiar({ fx })} />,
    formas: () => <Eleccion nombre={ui.formas.voxeles} valor={e.todos} opciones={[[false, ui.formas.superficie], [true, ui.formas.todos]]} elegir={(todos) => cambiar({ todos })} />,
    orden: () => <Eleccion nombre={ui.orden.titulo} valor={e.packed} opciones={[[true, ui.orden.kinepix], [false, ui.orden.azar]]} elegir={(packed) => cambiar({ packed })} />,
    progreso: () => <Rango nombre={ui.progreso} valor={e.p} min={0} max={1} paso={0.01} alCambiar={(p) => cambiar({ p })} />,
    fuerzas: () => (
      <>
        <Rango nombre={ui.fuerzas.resorte} valor={e.spring} min={5} max={200} paso={1} alCambiar={(spring) => cambiar({ spring })} />
        <Rango nombre={ui.fuerzas.freno} valor={e.drag} min={0.5} max={25} paso={0.5} alCambiar={(drag) => cambiar({ drag })} />
        <Eleccion nombre={ui.fuerzas.velocidad} valor={e.vectors} opciones={[[true, ui.fuerzas.ver], [false, ui.fuerzas.ocultar]]} elegir={(vectors) => cambiar({ vectors })} />
        <Accion onClick={() => cambiar({ kick: e.kick + 1 })}>{ui.lanzar}</Accion>
        <Accion onClick={() => cambiar({ spring: 70, drag: 9.5 })}>{ui.fuerzas.valores}</Accion>
      </>
    ),
    buffers: () => <Eleccion nombre={ui.buffers.velocidad} valor={e.slow} opciones={[[true, ui.buffers.lenta], [false, ui.buffers.rapida]]} elegir={(slow) => cambiar({ slow })} />,
    accesibilidad: () => (
      <>
        <Eleccion nombre={ui.accesibilidad.movimiento} valor={e.reducido} opciones={[[false, ui.accesibilidad.completo], [true, ui.accesibilidad.reducido]]} elegir={(reducido) => cambiar({ reducido })} />
        <Accion onClick={() => cambiar({ forma: (e.forma + 1) % 3 })}>{ui.accesibilidad.siguiente}</Accion>
      </>
    )
  };
  const { grillaVarios, grillaUno, campoVarios, campoUno } = ui.elegir.consejos;
  return (
    <div className={s.demo}>
      {demo}
      <Controles>{controles[capitulo]()}</Controles>
      {capitulo === "elegir" && (
        <p aria-live="polite" className={s.consejo}>{e.viaja ? (e.varios ? campoVarios : campoUno) : e.varios ? grillaVarios : grillaUno}</p>
      )}
    </div>
  );
}
