// Revisa el HTML generado de cada ruta, sin navegador: idioma, título, descripción, texto y enlaces al otro idioma.
//   npm run build && npm run html      (con VITE_SITE_URL en el build se controlan también canonical y hreflang)
import { readFileSync } from "node:fs";
import { ESTADOS } from "./estados.mjs";

const sitio = (process.env.VITE_SITE_URL ?? "").replace(/\/+$/, "");
const problemas = [], titulos = new Map();
let vistas = 0;
for (const e of ESTADOS.filter((x) => !x.es.includes("?"))) {
  for (const idioma of ["es", "en"]) {
    const ruta = e[idioma], html = readFileSync(new URL(`../build/client${ruta === "/" ? "" : ruta}/index.html`, import.meta.url), "utf8");
    const falta = (que) => problemas.push(`${ruta}: ${que}`);
    vistas++;
    if (!html.includes(`<html lang="${idioma}"`)) falta("lang");
    const titulo = /<title>([^<]+)<\/title>/.exec(html)?.[1];
    if (!titulo) falta("título");
    else if (titulos.has(titulo + idioma)) falta(`título repetido: ${titulo}`);
    titulos.set(titulo + idioma, ruta);
    if (!/<meta name="description" content="[^"]{20,}"/.test(html)) falta("descripción");
    if ((html.match(/<h1/g) ?? []).length !== 1) falta("un solo h1");
    const otro = idioma === "es" ? "en" : "es";
    if (!html.includes(`href="${e[otro]}"`)) falta(`enlace a ${e[otro]}`);
    if (sitio) {
      if (!html.includes(`rel="canonical" href="${sitio}${ruta}"`)) falta("canonical");
      for (const [l, r] of [["en", e.en], ["es", e.es], ["x-default", e.en]]) {
        if (!new RegExp(`<link[^>]*hrefLang="${l}"[^>]*href="${(sitio + r).replace(/[.?]/g, "\\$&")}"`, "i").test(html)) falta(`hreflang ${l}`);
      }
      if (!html.includes(`content="${sitio}/compartir.png"`)) falta("og:image");
    }
  }
}
console.log(problemas.length ? problemas.join("\n") : `OK  ${vistas} páginas generadas${sitio ? ", con direcciones absolutas" : ""}`);
process.exit(problemas.length ? 1 : 0);
