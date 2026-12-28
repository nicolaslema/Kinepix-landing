import { ejemplo } from "../../ejemplos";
import type { Capitulo } from "../../idiomas/rutas";
import { useIdioma } from "../../idiomas/useIdioma";
import { wiki } from "../../idiomas/wiki";
import { CajaCodigo } from "../../piezas";

const ARCHIVOS: Partial<Record<Capitulo, string>> = { fases: "tareas.ts", formas: "esfera.ts", progreso: "transition.glsl" };

export function Codigo({ capitulo }: { capitulo: Capitulo }) {
  const { idioma } = useIdioma();
  const { ui } = wiki[idioma];
  const archivo = ARCHIVOS[capitulo];
  if (!archivo) return null;
  const nombre = capitulo === "fases" ? ui.fasesArchivo : capitulo === "formas" ? ui.formas.archivo : "transition.ts";
  return <CajaCodigo key={capitulo} archivo={nombre} codigo={ejemplo(idioma, archivo)} />;
}
