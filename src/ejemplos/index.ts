import type { Idioma } from "../idiomas/rutas";
import { mostrar } from "./mostrar";

const ARCHIVOS = import.meta.glob<string>("./{es,en}/*", { query: "?raw", import: "default", eager: true });

/** El texto de `src/ejemplos/<idioma>/<archivo>`, listo para mostrar. */
export function ejemplo(idioma: Idioma, archivo: string): string {
  const texto = ARCHIVOS[`./${idioma}/${archivo}`];
  if (texto === undefined) throw new Error(`Falta el ejemplo ${idioma}/${archivo}`);
  return mostrar(texto);
}
