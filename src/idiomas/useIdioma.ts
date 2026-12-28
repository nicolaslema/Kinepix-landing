import { useLocation } from "react-router";
import { comun } from "./comun";
import { idiomaDe } from "./rutas";

/** El idioma sale de la dirección, y con él los textos comunes. */
export function useIdioma() {
  const idioma = idiomaDe(useLocation().pathname);
  return { idioma, t: comun[idioma] };
}
