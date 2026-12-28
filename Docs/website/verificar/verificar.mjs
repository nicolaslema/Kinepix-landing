// Compara el sitio con las medidas del diseño.
//   npm run build && npm run preview
//   npm run verificar -- [--url http://localhost:4173] [--solo wiki] [--ancho 1440] [--tolerancia 2]
import { readFileSync } from "node:fs";
import { chromium } from "playwright-core";
import { ANCHOS, ESTADOS, medir } from "./estados.mjs";

const arg = (nombre, porDefecto) => {
  const i = process.argv.indexOf(`--${nombre}`);
  return i > 0 ? process.argv[i + 1] : porDefecto;
};
const url = arg("url", "http://localhost:4173");
const solo = arg("solo", "");
const ancho = Number(arg("ancho", 0));
const tol = Number(arg("tolerancia", 2));
const medidas = JSON.parse(readFileSync(new URL("./medidas.json", import.meta.url), "utf8"));
const CAMPOS = ["etiqueta", "texto", "x", "y", "ancho", "alto", "color", "fondo", "letra"];

const navegador = await chromium.launch({
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" }),
  args: ["--enable-unsafe-swiftshader", ...(process.getuid?.() === 0 ? ["--no-sandbox"] : [])]
});
let fallas = 0;
for (const w of ANCHOS.filter((a) => !ancho || a === ancho)) {
  for (const estado of ESTADOS.filter((e) => e.id.includes(solo))) {
    const pagina = await navegador.newPage({ viewport: { width: w, height: 900 }, reducedMotion: "reduce" });
    const problemas = [];
    pagina.on("pageerror", (e) => problemas.push(`error en la página: ${e.message}`));
    await pagina.goto(url + estado.ruta);
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.waitForTimeout(1500);
    const real = await pagina.evaluate(medir);
    const ref = medidas[`${estado.id}@${w}`];
    if (real.ancho > w) problemas.push(`se desborda a lo ancho: ${real.ancho} px`);
    if (Math.abs(real.alto - ref.alto) > tol) problemas.push(`alto de página ${real.alto}, se esperaba ${ref.alto}`);
    if (real.lista.length !== ref.lista.length) problemas.push(`hay ${real.lista.length} elementos, se esperaban ${ref.lista.length}`);
    for (let i = 0; i < Math.min(real.lista.length, ref.lista.length); i++) {
      const a = real.lista[i], b = ref.lista[i];
      const mal = CAMPOS.filter((_, k) => (typeof b[k] === "number" ? Math.abs(a[k] - b[k]) > tol : a[k] !== b[k]));
      if (!mal.length) continue;
      problemas.push(`#${i} <${b[0]}> "${b[1]}": ` + mal.map((c) => `${c} ${a[CAMPOS.indexOf(c)]} (era ${b[CAMPOS.indexOf(c)]})`).join(", "));
      if (a[0] !== b[0] || a[1] !== b[1]) break; // desde acá las listas ya no coinciden
    }
    fallas += problemas.length;
    console.log(`${problemas.length ? "MAL" : "OK "} ${estado.id} a ${w} px`);
    problemas.slice(0, 8).forEach((p) => console.log(`     ${p}`));
    if (problemas.length > 8) console.log(`     y ${problemas.length - 8} más`);
    await pagina.close();
  }
}
await navegador.close();
console.log(fallas ? `\n${fallas} diferencias` : "\nTodo coincide");
process.exit(fallas ? 1 : 0);
