const MARCA = "// @mostrar\n";

/** El texto de un ejemplo sin las declaraciones que sólo hacen falta para compilarlo. */
export function mostrar(archivo: string): string {
  const texto = archivo.replace(/\r\n/g, "\n");
  const i = texto.indexOf(MARCA);
  return (i < 0 ? texto : texto.slice(i + MARCA.length)).trimEnd();
}
