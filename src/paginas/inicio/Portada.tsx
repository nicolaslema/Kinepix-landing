import { useEffect, useRef, useState } from "react";
import type { inicio } from "../../idiomas/es/inicio";
import { useIdioma } from "../../idiomas/useIdioma";
import { pideQuietud } from "../../kinepix/movimiento";
import { recorrido } from "../../kinepix/recorrido";
import { useDemo, type KX } from "../../kinepix/useDemo";
import { Boton, Lienzo, unir, useActual } from "../../piezas";
import s from "./inicio.module.css";

export function Portada({ t }: { t: typeof inicio }) {
  const { t: c } = useIdioma();
  const [progreso, setProgreso] = useState(0);
  const [anda, setAnda] = useState(true);
  const [sinGpu, setSinGpu] = useState(false);
  const campo = useRef<ReturnType<KX["mountField"]>>(null);
  const reloj = useRef(0);
  const actual = useActual({ progreso, anda });
  useEffect(() => { if (pideQuietud()) setAnda(false); }, []);

  const lienzo = useDemo((el, kx) => {
    const { paisaje, texto, maquina, mar } = kx.scenes;
    const montado = kx.mountField(el, { count: 50000, shapes: [paisaje(), texto(), maquina(), mar()], progress: actual.current.progreso, onError: () => setSinGpu(true) });
    if (!montado) return null;
    campo.current = montado;
    let antes = performance.now(), raf = 0;
    const cuadro = (ahora: number) => {
      raf = requestAnimationFrame(cuadro);
      const dt = Math.min(0.05, (ahora - antes) / 1000);
      antes = ahora;
      if (!actual.current.anda) return;
      reloj.current += dt;
      const valor = recorrido(reloj.current, 4, 1.4);
      montado.field.setProgress(valor);
      if (Math.abs(valor - actual.current.progreso) > 0.02) setProgreso(Math.round(valor * 100) / 100);
    };
    raf = requestAnimationFrame(cuadro);
    return { destroy() { cancelAnimationFrame(raf); campo.current = null; montado.destroy(); } };
  });
  const ir = (valor: number) => { setProgreso(valor); setAnda(false); campo.current?.field.setProgress(valor); };

  return (
    <>
      <div className={s.portada}>
        <Lienzo ref={lienzo} />
        {sinGpu && <p className={s.aviso}>{t.sinGpu}</p>}
      </div>
      <div className={unir("contenedor", s.barra)}>
        <Boton tono="secundario" className={s.reproducir} onClick={() => { reloj.current = progreso * 4; setAnda(!anda); }}>{anda ? c.pausar : c.reproducir}</Boton>
        <div className={s.pista}>
          <input type="range" min={0} max={3} step={0.01} aria-label={t.progreso} value={progreso} onChange={(e) => ir(Number(e.target.value))} />
          <div className={s.paradas}>
            {t.formas.map((nombre, i) => (
              <button key={nombre} type="button" className={unir("b", s.parada)} data-activa={Math.round(progreso) === i} onClick={() => ir(i)}>{nombre}</button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
