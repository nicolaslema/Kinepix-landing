// Compara el español con las medidas del diseño y revisa los dos idiomas.
//   npm run build && npm run preview
//   npm run verificar -- [--url http://localhost:4173] [--solo wiki] [--ancho 1440] [--idioma es|en] [--capturas carpeta]
import { mkdirSync, readFileSync } from "node:fs";
import { chromium } from "playwright-core";
import { ANCHOS, ESTADOS, medir, revisar, secciones } from "./estados.mjs";

const arg = (nombre, porDefecto) => {
  const i = process.argv.indexOf(`--${nombre}`);
  return i > 0 ? process.argv[i + 1] : porDefecto;
};
const url = arg("url", "http://localhost:4173"), solo = arg("solo", ""), ancho = Number(arg("ancho", 0));
const idiomas = arg("idioma", "") ? [arg("idioma")] : ["es", "en"], capturas = arg("capturas", "");
const TOLERANCIA = 2, A_LA_VEZ = 4;
const leer = (n) => JSON.parse(readFileSync(new URL(n, import.meta.url), "utf8"));
const medidas = leer("./medidas.json"), cambios = leer("./cambios.json");
const CAMPOS = ["etiqueta", "texto", "x", "y", "ancho", "alto", "color", "fondo", "letra"];
if (capturas) mkdirSync(capturas, { recursive: true });

/** Los capítulos y pasos de la wiki son enlaces, y en el diseño eran botones con la misma forma. */
const igualar = (e) => (e === "a" ? "button" : e);

function comparar(id, real, ref) {
  const problemas = [], permitidas = cambios[id] ?? [];
  const mias = secciones(real.lista), suyas = secciones(ref.lista).filter((x) => !(cambios.quitadas[id] ?? []).includes(x.nombre));
  if (mias.length !== suyas.length) problemas.push(`hay ${mias.length} secciones, se esperaban ${suyas.length}: ${mias.map((p) => p.nombre).join(" | ")}`);
  let cambiadas = 0;
  suyas.forEach((suya, k) => {
    if (permitidas.includes(suya.nombre)) { cambiadas++; return; }
    const mia = mias[k];
    if (!mia) return;
    if (mia.filas.length !== suya.filas.length) problemas.push(`[${suya.nombre}] hay ${mia.filas.length} elementos, se esperaban ${suya.filas.length}`);
    for (let i = 0; i < Math.min(mia.filas.length, suya.filas.length); i++) {
      const a = mia.filas[i], b = suya.filas[i];
      const mal = CAMPOS.filter((c, j) => (typeof b[j] === "number" ? Math.abs(a[j] - b[j]) > TOLERANCIA : j === 0 ? igualar(a[0]) !== igualar(b[0]) : a[j] !== b[j]));
      if (!mal.length) continue;
      problemas.push(`[${suya.nombre}] #${i} <${b[0]}> "${b[1]}": ` + mal.map((c) => `${c} ${a[CAMPOS.indexOf(c)]} (era ${b[CAMPOS.indexOf(c)]})`).join(", "));
      if (igualar(a[0]) !== igualar(b[0]) || a[1] !== b[1]) break;
    }
  });
  return { problemas, cambiadas };
}

const navegador = await chromium.launch({
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" }),
  args: ["--enable-unsafe-swiftshader"]
});
const trabajos = idiomas.flatMap((idioma) => ANCHOS.filter((a) => !ancho || a === ancho).flatMap((w) => ESTADOS.filter((e) => e.id.includes(solo)).map((estado) => ({ idioma, w, estado }))));
let fallas = 0, cambiadas = 0;

async function revisarVista({ idioma, w, estado }) {
  const pagina = await navegador.newPage({ viewport: { width: w, height: 900 }, reducedMotion: "reduce" });
  const problemas = [];
  pagina.on("pageerror", (e) => problemas.push(`error en la página: ${e.message}`));
  pagina.on("console", (m) => { if (m.type() === "error") problemas.push(`consola: ${m.text()}`); });
  try {
    await pagina.goto(url + estado[idioma]);
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.waitForTimeout(1500);
    problemas.push(...(await pagina.evaluate(revisar, idioma)));
    if (capturas) await pagina.screenshot({ path: `${capturas}/${estado.id}-${idioma}-${w}.png`, fullPage: true });
    if (idioma === "es") {
      // El selector de idioma no existía en el diseño
      await pagina.addStyleTag({ content: "[data-nuevo]{display:none!important}" });
      const r = comparar(estado.id, await pagina.evaluate(medir), medidas[`${estado.id}@${w}`]);
      problemas.push(...r.problemas);
      cambiadas += r.cambiadas;
    }
  } catch (e) {
    problemas.push(`no se pudo revisar: ${e.message}`);
  }
  await pagina.close();
  fallas += problemas.length;
  console.log([`${problemas.length ? "MAL" : "OK "} ${estado.id} ${idioma} ${w}`, ...problemas.slice(0, 8).map((p) => `     ${p}`), ...(problemas.length > 8 ? [`     y ${problemas.length - 8} más`] : [])].join("\n"));
}

await Promise.all(Array.from({ length: A_LA_VEZ }, async () => { while (trabajos.length) await revisarVista(trabajos.shift()); }));
await navegador.close();
console.log(`${fallas ? `\n${fallas} diferencias` : "\nTodo coincide"}. Secciones cambiadas a propósito, sin comparar: ${cambiadas}`);
process.exit(fallas ? 1 : 0);
