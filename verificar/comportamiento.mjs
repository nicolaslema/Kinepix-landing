// Prueba lo que no se ve en las medidas: rutas, idiomas, demos vivas, imágenes, teclado y contextos WebGL.
//   npm run build && npm run preview
//   npm run comportamiento -- [--url http://localhost:4173] [--solo texto]
import { chromium } from "playwright-core";
import { ESTADOS } from "./estados.mjs";

const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : d; };
const url = arg("url", "http://localhost:4173"), solo = arg("solo", "");
const navegador = await chromium.launch({
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" }), args: ["--enable-unsafe-swiftshader"]
});
const igual = (a, b, que) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${que}: ${JSON.stringify(a)}, se esperaba ${JSON.stringify(b)}`); };
const cierto = (x, que) => { if (!x) throw new Error(que); };

/** Cuántos colores distintos se ven en un canvas. Uno solo es una demo vacía. */
const colores = async (pagina, lienzo) => {
  const png = (await lienzo.screenshot()).toString("base64");
  return pagina.evaluate(async (datos) => {
    const img = new Image();
    img.src = `data:image/png;base64,${datos}`;
    await img.decode();
    const c = new OffscreenCanvas(img.width, img.height), g = c.getContext("2d");
    g.drawImage(img, 0, 0);
    const d = g.getImageData(8, 8, img.width - 16, img.height - 16).data, vistos = new Set();
    for (let i = 0; i < d.length; i += 4) vistos.add((d[i] >> 4) * 256 + (d[i + 1] >> 4) * 16 + (d[i + 2] >> 4));
    return vistos.size;
  }, png);
};
const camino = (pagina) => { const u = new URL(pagina.url()); return u.pathname + u.search; };
const secuencia = (pagina) => pagina.getByRole("group", { name: "Secuencia" }).locator('[aria-pressed="true"]').allTextContents();

const PRUEBAS = {
  async "rutas desconocidas"(p) {
    for (const [desde, hasta, lang] of [["/wiki", "/wiki/choosing", "en"], ["/es/wiki/no-existe", "/es/wiki/elegir", "es"], ["/es/wiki", "/es/wiki/elegir", "es"]]) {
      await p.goto(url + desde);
      await p.waitForURL(url + hasta, { timeout: 5000 });
      await p.waitForSelector("h1");
      igual(await p.evaluate(() => document.documentElement.lang), lang, `lang de ${hasta}`);
    }
    await p.goto(`${url}/es/nada`);
    igual(await p.locator("h1").textContent(), "Esta página no existe", "página desconocida");
  },
  async "cambio de idioma"(p) {
    await p.goto(`${url}/playground?engine=field`);
    await p.getByRole("link", { name: "Español" }).click();
    await p.waitForURL("**/es/playground?motor=campo");
    igual(await p.locator('[aria-pressed="true"]').first().textContent(), "Campo GPU", "motor elegido");
    await p.goto(`${url}/es/wiki/mascaras`);
    await p.getByRole("link", { name: "English" }).click();
    await p.waitForURL("**/wiki/masks");
    igual(await p.locator("h1").textContent(), "Writing with cells", "capítulo en inglés");
    igual(await p.evaluate(() => document.documentElement.lang), "en", "lang");
  },
  async "anclas al entrar directo"(p) {
    await p.goto(`${url}/es/componentes#efectos`);
    await p.waitForTimeout(800);
    const y = await p.locator("#efectos").evaluate((e) => e.getBoundingClientRect().top);
    cierto(y >= -5 && y < 300, `#efectos quedó a ${y} px`);
  },
  async "las 21 demos de componentes"(p) {
    await p.goto(`${url}/es/componentes`);
    const lienzos = await p.locator("canvas").all();
    igual(lienzos.length, 21, "cantidad de demos");
    const vacias = [];
    for (const [i, l] of lienzos.entries()) {
      await l.scrollIntoViewIfNeeded();
      let n = 0;
      for (let k = 0; k < 12 && n < 4; k++) { await p.waitForTimeout(250); n = await colores(p, l); }
      if (n < 4) vacias.push(`${i} (${await l.getAttribute("aria-label")}): ${n} colores`);
    }
    igual(vacias, [], "demos vacías");
  },
  async "demos de inicio"(p) {
    await p.goto(`${url}/es`);
    for (const l of await p.locator("canvas").all()) {
      await l.scrollIntoViewIfNeeded();
      await p.waitForTimeout(900);
      const n = await colores(p, l);
      cierto(n >= 3, `una demo muestra ${n} colores`);
    }
  },
  async "portada: barra, nombres y pausa"(p) {
    await p.goto(`${url}/es`);
    const barra = p.locator('input[type="range"]').first();
    await p.waitForFunction(() => Number(document.querySelector('input[type="range"]').value) > 0.05, null, { timeout: 9000 });
    await p.getByRole("button", { name: "Máquina" }).click();
    igual(await barra.inputValue(), "2", "progreso");
    await p.waitForTimeout(500);
    igual(await barra.inputValue(), "2", "progreso en pausa");
    await p.getByRole("button", { name: "Reproducir" }).click();
    await p.waitForFunction(() => Number(document.querySelector('input[type="range"]').value) > 2.05, null, { timeout: 9000 });
  },
  async "capítulos de la wiki"(p) {
    for (const e of ESTADOS.filter((x) => x.id.startsWith("wiki-") && !/fases|calidad/.test(x.id))) {
      await p.goto(url + e.en);
      const l = p.locator("canvas").first();
      let n = 0;
      for (let k = 0; k < 10 && n < 3; k++) { await p.waitForTimeout(250); n = await colores(p, l); }
      cierto(n >= 3, `${e.id} muestra ${n} colores`);
    }
    await p.goto(`${url}/wiki/cells`);
    await p.locator("canvas").hover();
    await p.waitForTimeout(500);
    cierto(/^#[0-9a-f]{6}$/i.test((await p.locator("dl dd").last().textContent()) ?? ""), "la celda no muestra su color");
  },
  async "la wiki conserva los valores"(p) {
    await p.goto(`${url}/es/wiki/orden`);
    await p.getByRole("button", { name: "Al azar" }).click();
    await p.getByRole("link", { name: /^Siguiente/ }).click();
    await p.waitForURL("**/progreso");
    await p.getByRole("link", { name: /^Anterior/ }).click();
    await p.waitForURL("**/orden");
    igual(await p.getByRole("button", { name: "Al azar" }).getAttribute("aria-pressed"), "true", "opción elegida");
  },
  async "playground: controles y código"(p) {
    await p.goto(`${url}/es/playground`);
    const codigo = p.getByRole("region", { name: "Código" });
    for (const t of ["", "A", "MUNDO"]) {
      await p.getByLabel("Máscara de texto").fill(t);
      await p.waitForTimeout(250);
      const texto = await codigo.textContent();
      igual(texto.includes("text="), t !== "", `el código con texto "${t}"`);
    }
    await p.getByRole("button", { name: "Bosque" }).click();
    cierto((await codigo.textContent()).includes("#a5e39a"), "la paleta no llegó al código");
    await p.getByText("Textura", { exact: true }).click();
    await p.getByRole("button", { name: "Turbulencia" }).click();
    cierto(await p.getByRole("button", { name: "Turbulencia" }).isVisible(), "el grupo se cerró solo");
    await p.getByRole("button", { name: "Volver al inicio" }).click();
    igual(await p.getByLabel("Máscara de texto").inputValue(), "PIXEL", "valores del inicio");
    await p.waitForFunction(() => /celdas/.test(document.querySelector("output").textContent));
  },
  async "playground: imágenes"(p) {
    await p.goto(`${url}/es/playground?motor=campo`);
    const archivo = p.locator('input[type="file"]');
    await p.waitForFunction(() => /píxeles/.test(document.querySelector("output").textContent), null, { timeout: 15000 });
    const antes = await secuencia(p);
    await archivo.setInputFiles({ name: "nota.png", mimeType: "image/png", buffer: Buffer.from("esto no es una imagen") });
    await p.getByRole("alert").waitFor();
    igual(await secuencia(p), antes, "la secuencia con un archivo inválido");
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="#f00"/></svg>';
    await archivo.setInputFiles({ name: "rojo.svg", mimeType: "image/svg+xml", buffer: Buffer.from(svg) });
    await p.getByRole("button", { name: "Imagen", exact: true }).first().waitFor();
    await p.waitForFunction(() => !document.querySelector('[role="alert"]'));
    igual((await secuencia(p)).at(-1), "Imagen", "última forma");
    await p.waitForTimeout(2500);
    cierto((await colores(p, p.locator("canvas"))) > 3, "la imagen no se ve");
  },
  async "movimiento reducido"(p) {
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.goto(`${url}/es`);
    await p.waitForTimeout(2000);
    cierto(await p.getByRole("button", { name: "Reproducir" }).isVisible(), "el recorrido arrancó solo");
    const foto = async () => (await p.locator("canvas").first().screenshot()).toString("base64");
    const a = await foto();
    await p.waitForTimeout(1500);
    cierto(a === (await foto()), "la portada se mueve");
  },
  async "teclado: foco visible"(p) {
    for (const r of ["/es", "/es/playground", "/es/wiki/mascaras"]) {
      await p.goto(url + r);
      await p.waitForTimeout(500);
      for (let i = 0; i < 25; i++) {
        await p.keyboard.press("Tab");
        const f = await p.evaluate(() => { const e = document.activeElement, s = getComputedStyle(e); return { que: `${e.tagName} ${e.textContent.slice(0, 30)}`, ok: e === document.body || (s.outlineStyle !== "none" && parseFloat(s.outlineWidth) >= 2) }; });
        cierto(f.ok, `${r}: sin foco visible en ${f.que}`);
      }
    }
  },
  async "diez vueltas sin perder contextos"(p, avisos) {
    await p.goto(`${url}/es`);
    for (let v = 0; v < 10; v++) {
      for (const n of ["Playground", "Componentes", "Wiki", "Sistema", "Inicio"]) {
        await p.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: n, exact: true }).click();
        await p.waitForTimeout(n === "Componentes" ? 450 : 180);
      }
    }
    igual(avisos.filter((a) => /context|webgl/i.test(a)), [], "avisos de WebGL");
  }
};

let fallas = 0;
const cola = Object.entries(PRUEBAS).filter(([n]) => n.includes(solo));
await Promise.all(Array.from({ length: 3 }, async () => {
  while (cola.length) {
    const [nombre, probar] = cola.shift();
    const contexto = await navegador.newContext({ viewport: { width: 1280, height: 900 } });
    const pagina = await contexto.newPage();
    const avisos = [];
    pagina.on("pageerror", (e) => avisos.push(`error: ${e.message}`));
    // El servidor contesta 404 con la página de respaldo, y Chrome lo anota como error
    pagina.on("console", (m) => { if (["error", "warning"].includes(m.type()) && !/404/.test(m.text())) avisos.push(`${m.type()}: ${m.text()}`); });
    try {
      await probar(pagina, avisos);
      const errores = avisos.filter((a) => a.startsWith("error"));
      if (errores.length) throw new Error(`consola: ${errores.slice(0, 3).join(" | ")}`);
      console.log(`OK  ${nombre}${avisos.length ? `  (avisos: ${[...new Set(avisos)].slice(0, 2).join(" | ").slice(0, 200)})` : ""}`);
    } catch (e) {
      fallas++;
      console.log(`MAL ${nombre}: ${e.message.split("\n").slice(0, 3).join(" ").slice(0, 400)}`);
    }
    await contexto.close();
  }
}));
await navegador.close();
process.exit(fallas ? 1 : 0);
