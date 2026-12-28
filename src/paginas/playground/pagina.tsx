import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import type { Shape } from "@kinepix/gpu";
import { playground as en } from "../../idiomas/en/playground";
import { playground as es } from "../../idiomas/es/playground";
import { busquedaMotor, motorDe } from "../../idiomas/rutas";
import { useIdioma } from "../../idiomas/useIdioma";
import { pideQuietud } from "../../kinepix/movimiento";
import { recorrido } from "../../kinepix/recorrido";
import { useDemo, type KX } from "../../kinepix/useDemo";
import { Boton, CajaCodigo, estilos, Lienzo, Marco, Pildora, unir, useActual, useHidratado, useRetraso } from "../../piezas";
import { codigoCampo, codigoGrilla, type Lenguaje } from "./codigo";
import { ControlesCampo, ControlesGrilla } from "./Controles";
import { autoGrilla, CAMPO, conImagen, FONDO, GRILLA, opcionesGrilla, type EstadoCampo, type EstadoGrilla, type Forma } from "./opciones";
import s from "./playground.module.css";

export { metadatos as meta } from "../../idiomas/metadatos";

type Textos = typeof es;
const TEXTOS = { es, en };

function useNumero() {
  const { idioma } = useIdioma();
  return (n: number, decimales = 0) => n.toLocaleString(idioma === "es" ? "es-AR" : "en-US", { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
}

/** Lee algo del motor cada 700 ms. */
function useLectura(leer: () => string | null): string {
  const [texto, setTexto] = useState("");
  const actual = useActual(leer);
  useEffect(() => {
    const id = setInterval(() => { const nuevo = actual.current(); if (nuevo !== null) setTexto(nuevo); }, 700);
    return () => clearInterval(id);
  }, []);
  return texto;
}

const Barra = ({ acciones, estado }: { acciones: [string, () => void][]; estado: string }) => (
  <div className={s.barra}>
    <div className={s.acciones}>{acciones.map(([nombre, hacer], i) => <Boton key={i} tono="secundario" className={s.accion} onClick={hacer}>{nombre}</Boton>)}</div>
    <output>{estado}</output>
  </div>
);

function VistaGrilla({ g, volver, t }: { g: EstadoGrilla; volver(): void; t: Textos }) {
  const numero = useNumero();
  const actual = useActual(g);
  const grilla = useRef<ReturnType<KX["mountPublic"]> | null>(null);
  const lienzo = useDemo((el, kx) => {
    const montada = kx.mountPublic(el, opcionesGrilla(actual.current), autoGrilla(actual.current));
    grilla.current = montada;
    return { destroy() { grilla.current = null; montada.destroy(); } };
  });
  useRetraso(() => grilla.current?.set(opcionesGrilla(actual.current), autoGrilla(actual.current)), 90, [g]);
  const estado = useLectura(() => {
    const x = grilla.current?.stats();
    return x ? t.estado.grilla(numero(x.cells), numero(x.active), numero(x.fps)) : null;
  });
  return (
    <>
      <div className={unir("px", s.vista)}><Lienzo ref={lienzo} nombre={t.vista.grilla} /></div>
      <Barra acciones={[[t.acciones.onda, () => grilla.current?.ripple()], [t.acciones.inicio, volver]]} estado={estado} />
    </>
  );
}

function VistaCampo({ f, imagen, progreso, setProgreso, anda, setAnda, t }: {
  f: EstadoCampo; imagen: Shape | null; progreso: number; setProgreso(p: number): void; anda: boolean; setAnda(a: boolean): void; t: Textos;
}) {
  const numero = useNumero();
  const [error, setError] = useState("");
  const actual = useActual({ f, imagen, progreso, anda });
  const reloj = useRef(progreso * 4);
  const campo = useRef<{ montado: NonNullable<ReturnType<KX["mountField"]>>; formas(): Shape[] } | null>(null);
  const lienzo = useDemo((el, kx) => {
    // Las formas se comparan por identidad: cada una se crea una sola vez
    const creadas = new Map<string, Shape>();
    const formas = () => {
      const { f, imagen } = actual.current;
      return f.formas.map((id) => {
        if (id === "imagen" && imagen) return imagen;
        const clave = id === "texto" ? `texto ${f.texto}` : id;
        const forma = creadas.get(clave) ?? (id === "texto" ? kx.word(f.texto) : kx.scenes[id]());
        creadas.set(clave, forma);
        return forma;
      });
    };
    const montado = kx.mountField(el, { background: FONDO, shapes: formas(), count: actual.current.f.count, progress: actual.current.progreso, onError: (e) => setError(t.error(e.message)) });
    if (!montado) return null;
    campo.current = { montado, formas };
    let raf = 0, antes = performance.now();
    const cuadro = (ahora: number) => {
      raf = requestAnimationFrame(cuadro);
      const dt = Math.min(0.05, (ahora - antes) / 1000), { f, anda, progreso } = actual.current;
      antes = ahora;
      if (!anda || f.formas.length < 2) return;
      reloj.current += dt;
      const valor = recorrido(reloj.current, f.formas.length, 1.3);
      montado.field.setProgress(valor);
      if (Math.abs(valor - progreso) > 0.02) setProgreso(Math.round(valor * 100) / 100);
    };
    raf = requestAnimationFrame(cuadro);
    return { destroy() { cancelAnimationFrame(raf); campo.current = null; montado.destroy(); } };
  });
  useRetraso(() => {
    if (!campo.current) return;
    const { montado: { field }, formas } = campo.current;
    field.setShapes(formas());
    field.setCount(actual.current.f.count);
  }, 250, [f, imagen]);
  // Con el recorrido en pausa, el progreso lo decide la persona
  useEffect(() => { if (!anda) campo.current?.montado.field.setProgress(progreso); }, [progreso, anda]);

  const estado = useLectura(() => {
    const x = campo.current?.montado.field.getStats();
    return x?.fps ? t.estado.campo(numero(x.count), numero(x.fps), numero(x.scriptMs, 1)) : null;
  });
  const ir = (p: number) => { setAnda(false); setProgreso(p); };
  return (
    <>
      <div className={unir("px", s.vista)}>
        <Lienzo ref={lienzo} nombre={t.vista.campo} />
        {error && <p className={s.aviso}>{error}</p>}
      </div>
      <Barra estado={estado} acciones={[
        [anda ? t.acciones.pausar : t.acciones.reproducir, () => { reloj.current = progreso * 4; setAnda(!anda); }],
        [t.acciones.pulso, () => { const el = lienzo.current; if (el) campo.current?.montado.field.pulse([el.clientWidth / 2, el.clientHeight / 2]); }]
      ]} />
      <div>
        <input type="range" aria-label={t.progreso} min={0} max={Math.max(1, f.formas.length - 1)} step={0.01} value={progreso} onChange={(e) => ir(Number(e.target.value))} />
        <div className={s.paradas}>
          {f.formas.map((id, i) => (
            <button key={id} type="button" className={unir("b", s.parada)} data-activa={Math.round(progreso) === i} onClick={() => ir(i)}>{t.campo.nombres[id]}</button>
          ))}
        </div>
      </div>
    </>
  );
}

export default function Playground() {
  const { idioma } = useIdioma();
  const t = TEXTOS[idioma];
  const navegar = useNavigate();
  const { search } = useLocation();
  const motor = motorDe(idioma, useHidratado() ? search : "");
  const [g, setG] = useState(GRILLA);
  const [f, setF] = useState(CAMPO);
  const [progreso, setProgreso] = useState(0);
  const [anda, setAnda] = useState(true);
  const [imagen, setImagen] = useState<Shape | null>(null);
  const [errorImagen, setErrorImagen] = useState("");
  const [lenguaje, setLenguaje] = useState<Lenguaje>("React");
  useEffect(() => { if (pideQuietud()) setAnda(false); }, []);

  const cambiarF = (parte: Partial<EstadoCampo>) => {
    setF((x) => ({ ...x, ...parte }));
    if (parte.formas) setProgreso((p) => Math.min(p, parte.formas!.length - 1));
  };
  const ir = (p: number) => { setAnda(false); setProgreso(p); };
  const subir = async (archivo: File) => {
    try {
      const { fileShape } = await import("../../kinepix/demos");
      setImagen(await fileShape(archivo));
      setErrorImagen("");
      const formas: Forma[] = conImagen(f.formas);
      cambiarF({ formas });
      ir(formas.indexOf("imagen"));
    } catch {
      setErrorImagen(t.noEsImagen);
    }
  };
  const codigo = motor === "grilla" ? codigoGrilla(opcionesGrilla(g), lenguaje, t.codigo) : codigoCampo(f, anda ? 1 : progreso, lenguaje, t.codigo);

  return (
    <Marco>
      <main>
        <div className={unir("contenedor", s.intro)}>
          <h1 className={estilos.titulo}>{t.titulo}</h1>
          <div role="group" aria-label={t.motor} className={s.motores}>
            {(["grilla", "campo"] as const).map((m) => (
              <Pildora key={m} className={s.motor} activa={m === motor} onClick={() => navegar(busquedaMotor(idioma, m), { replace: true, preventScrollReset: true })}>{t.motores[m]}</Pildora>
            ))}
          </div>
        </div>
        <div className={unir("contenedor", s.cuerpo)}>
          <div className={s.principal}>
            {motor === "grilla"
              ? <VistaGrilla g={g} volver={() => setG(GRILLA)} t={t} />
              : <VistaCampo f={f} imagen={imagen} progreso={progreso} setProgreso={setProgreso} anda={anda} setAnda={setAnda} t={t} />}
            <div className={s.codigo}>
              <div className={s.codigoTitulo}>
                <h2 className="titulo">{t.codigo.titulo}</h2>
                <div role="group" aria-label={t.codigo.formato} className={s.lenguajes}>
                  {(["React", "js"] as const).map((l) => <Pildora key={l} activa={l === lenguaje} onClick={() => setLenguaje(l)}>{l === "js" ? t.codigo.sinFramework : l}</Pildora>)}
                </div>
              </div>
              <CajaCodigo panel className={s.caja} archivo={t.codigo.archivos[motor][lenguaje]} codigo={codigo} />
            </div>
          </div>
          <aside aria-label={t.controles} className={s.controles}>
            {motor === "grilla"
              ? <ControlesGrilla key="grilla" g={g} cambiar={(p) => setG((x) => ({ ...x, ...p }))} t={t} />
              : <ControlesCampo key="campo" f={f} cambiar={cambiarF} ir={ir} subir={subir} error={errorImagen} t={t} />}
          </aside>
        </div>
      </main>
    </Marco>
  );
}
