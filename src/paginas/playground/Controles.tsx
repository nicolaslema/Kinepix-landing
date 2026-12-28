import type { ReactNode } from "react";
import type { playground } from "../../idiomas/es/playground";
import { useIdioma } from "../../idiomas/useIdioma";
import { EFECTOS } from "../../kinepix/efectos";
import { Campo, Deslizador, Pildora, unir } from "../../piezas";
import { alternar, FORMAS, PALETAS, type EstadoCampo, type EstadoGrilla, type Forma, type Paleta } from "./opciones";
import s from "./playground.module.css";

type Textos = typeof playground;

const Grupo = ({ nombre, abierto, children }: { nombre: string; abierto?: boolean; children: ReactNode }) => (
  <details open={abierto} className={unir("px", s.grupo)}>
    <summary>{nombre}<span aria-hidden="true" className="sign" /></summary>
    <div className={s.items}>{children}</div>
  </details>
);

function Eleccion<T extends string | number | boolean>({ nombre, valor, opciones, elegir }: {
  nombre: string; valor: T | T[]; opciones: readonly (readonly [T, string, string[]?])[]; elegir(v: T): void;
}) {
  return (
    <div role="group" aria-label={nombre} className={s.eleccion}>
      <span>{nombre}</span>
      <div>
        {opciones.map(([v, texto, colores]) => (
          <Pildora key={String(v)} className={s.opcion} activa={Array.isArray(valor) ? valor.includes(v) : v === valor} onClick={() => elegir(v)}>
            {texto}{colores?.map((c) => <span key={c} aria-hidden="true" className={s.color} style={{ background: c }} />)}
          </Pildora>
        ))}
      </div>
    </div>
  );
}

function Rango({ nombre, valor, min, max, paso, unidad = "", alCambiar }: {
  nombre: string; valor: number; min: number; max: number; paso: number; unidad?: string; alCambiar(v: number): void;
}) {
  const { idioma } = useIdioma();
  const mostrado = (idioma === "es" ? String(valor).replace(".", ",") : String(valor)) + unidad;
  return <Deslizador className={s.rango} nombre={nombre} valor={valor} mostrado={mostrado} min={min} max={max} paso={paso} alCambiar={alCambiar} />;
}

export function ControlesGrilla({ g, cambiar, t: todo }: { g: EstadoGrilla; cambiar(p: Partial<EstadoGrilla>): void; t: Textos }) {
  const t = todo.grilla;
  const siNo = [[true, t.si], [false, t.no]] as const;
  return (
    <>
      <Grupo nombre={t.base} abierto>
        <Eleccion nombre={t.paleta} valor={g.paleta} opciones={(Object.keys(PALETAS) as Paleta[]).map((p) => [p, t.paletas[p], PALETAS[p]] as const)} elegir={(paleta) => cambiar({ paleta })} />
        <Rango nombre={t.separacion} valor={g.gap} min={6} max={24} paso={1} unidad=" px" alCambiar={(gap) => cambiar({ gap })} />
        <Rango nombre={t.crecimiento} valor={g.ease} min={0.03} max={0.4} paso={0.01} alCambiar={(ease) => cambiar({ ease })} />
      </Grupo>
      <Grupo nombre={t.texto} abierto>
        <Campo nombre={t.mascara} maxLength={14} value={g.texto} onChange={(e) => cambiar({ texto: e.target.value })} />
        <Eleccion nombre={t.aparicion} valor={g.reveal} opciones={[["instant", t.instant], ["typewriter", t.typewriter]]} elegir={(reveal) => cambiar({ reveal })} />
      </Grupo>
      <Grupo nombre={t.puntero}>
        <Eleccion nombre={t.reaccion} valor={g.hover} opciones={[["classic", t.classic], ["reactive", t.reactive], ["no", t.nada]]} elegir={(hover) => cambiar({ hover })} />
        <Eleccion nombre={t.iman} valor={g.iman} opciones={[["no", t.no], ["attract", t.attract], ["repel", t.repel]]} elegir={(iman) => cambiar({ iman })} />
        <Rango nombre={t.radio} valor={g.radio} min={40} max={260} paso={5} unidad=" px" alCambiar={(radio) => cambiar({ radio })} />
      </Grupo>
      <Grupo nombre={t.efectos} abierto>
        <p className={s.nota}>{t.efectosNota}</p>
        <Eleccion nombre={t.activos} valor={EFECTOS.filter((id) => g.fx[id])} opciones={EFECTOS.map((id) => [id, todo.efecto(id)] as const)} elegir={(id) => cambiar({ fx: { ...g.fx, [id]: !g.fx[id] } })} />
      </Grupo>
      <Grupo nombre={t.textura}>
        <Eleccion nombre={t.patron} valor={g.textura} opciones={[["no", t.ninguno], ["waves", t.waves], ["perlin", t.perlin], ["cells", t.cells], ["turbulence", t.turbulence]]} elegir={(textura) => cambiar({ textura })} />
        <Rango nombre={t.fuerza} valor={g.texFuerza} min={0.05} max={1} paso={0.05} alCambiar={(texFuerza) => cambiar({ texFuerza })} />
      </Grupo>
      <Grupo nombre={t.ondasClic}>
        <Eleccion nombre={t.ondas} valor={g.ondas} opciones={siNo} elegir={(ondas) => cambiar({ ondas })} />
        <Rango nombre={t.velocidad} valor={g.vel} min={0.1} max={1.2} paso={0.05} alCambiar={(vel) => cambiar({ vel })} />
        <Rango nombre={t.grosor} valor={g.grosor} min={10} max={120} paso={5} unidad=" px" alCambiar={(grosor) => cambiar({ grosor })} />
        <Rango nombre={t.fuerza} valor={g.fuerza} min={5} max={60} paso={1} alCambiar={(fuerza) => cambiar({ fuerza })} />
      </Grupo>
      <Grupo nombre={t.respiracion}>
        <Eleccion nombre={t.respiracion} valor={g.respira} opciones={siNo} elegir={(respira) => cambiar({ respira })} />
        <Rango nombre={t.velocidad} valor={g.respVel} min={0.2} max={4} paso={0.1} alCambiar={(respVel) => cambiar({ respVel })} />
      </Grupo>
    </>
  );
}

export function ControlesCampo({ f, cambiar, ir, subir, error, t: todo }: {
  f: EstadoCampo; cambiar(p: Partial<EstadoCampo>): void; ir(progreso: number, formas: Forma[]): void; subir(archivo: File): void; error: string; t: Textos;
}) {
  const t = todo.campo;
  return (
    <>
      <Grupo nombre={t.formas} abierto>
        <p className={s.nota}>{t.formasNota}</p>
        <Eleccion nombre={t.secuencia} valor={f.formas} opciones={FORMAS.map((id) => [id, t.nombres[id]] as const)} elegir={(id) => {
          const formas = alternar(f.formas, id);
          if (formas === f.formas) return;
          cambiar({ formas });
          if (formas.length > f.formas.length) ir(formas.length - 1, formas);
        }} />
      </Grupo>
      <Grupo nombre={t.textoImagen} abierto>
        <Campo nombre={t.texto} maxLength={14} value={f.texto} onChange={(e) => cambiar({ texto: e.target.value })} />
        <label className={s.archivo}>
          <span>{t.imagen}</span>
          <input type="file" accept="image/*" onChange={(e) => { const [archivo] = e.target.files ?? []; if (archivo) subir(archivo); }} />
        </label>
        {error && <p role="alert" className={s.nota}>{error}</p>}
      </Grupo>
      <Grupo nombre={t.cantidad} abierto>
        <Eleccion nombre={t.pixeles} valor={f.count} opciones={[10, 40, 80, 150].map((n) => [n * 1000, t.mil(n)] as const)} elegir={(count) => cambiar({ count })} />
        <p className={s.nota}>{t.cantidadNota}</p>
      </Grupo>
    </>
  );
}
