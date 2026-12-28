import esferaEn from "../../ejemplos/en/esfera.ts?raw";
import tareasEn from "../../ejemplos/en/tareas.ts?raw";
import transitionEn from "../../ejemplos/en/transition.glsl?raw";
import esferaEs from "../../ejemplos/es/esfera.ts?raw";
import tareasEs from "../../ejemplos/es/tareas.ts?raw";
import transitionEs from "../../ejemplos/es/transition.glsl?raw";
import { mostrar } from "../../ejemplos/mostrar";
import type { Capitulo } from "../../idiomas/rutas";
import { useIdioma } from "../../idiomas/useIdioma";
import { wiki } from "../../idiomas/wiki";
import { CajaCodigo } from "../../piezas";

const CODIGO = {
  es: { fases: tareasEs, formas: esferaEs, progreso: transitionEs },
  en: { fases: tareasEn, formas: esferaEn, progreso: transitionEn }
};

export function Codigo({ capitulo }: { capitulo: Capitulo }) {
  const { idioma } = useIdioma();
  const { ui } = wiki[idioma];
  if (capitulo !== "fases" && capitulo !== "formas" && capitulo !== "progreso") return null;
  const archivo = { fases: ui.fasesArchivo, formas: ui.formas.archivo, progreso: "transition.ts" }[capitulo];
  return <CajaCodigo key={capitulo} archivo={archivo} codigo={mostrar(CODIGO[idioma][capitulo])} />;
}
