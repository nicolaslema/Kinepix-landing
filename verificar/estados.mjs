// Adaptado de Docs/website/verificar/estados.mjs: rutas en los dos idiomas.
export const CAPITULOS = {
  elegir: "choosing", bucle: "loop", fases: "phases", celdas: "cells", influencias: "influences", mascaras: "masks", efectos: "effects",
  formas: "shapes", orden: "order", progreso: "progress", fuerzas: "forces", buffers: "buffers", calidad: "quality", accesibilidad: "accessibility"
};
export const ESTADOS = [
  { id: "inicio", es: "/es", en: "/" },
  { id: "playground-grilla", es: "/es/playground", en: "/playground" },
  { id: "playground-campo", es: "/es/playground?motor=campo", en: "/playground?engine=field" },
  { id: "componentes", es: "/es/componentes", en: "/components" },
  { id: "sistema", es: "/es/sistema", en: "/system" },
  ...Object.entries(CAPITULOS).map(([es, en]) => ({ id: `wiki-${es}`, es: `/es/wiki/${es}`, en: `/wiki/${en}` }))
];
export const ANCHOS = [1440, 390];

/** Corre dentro de la página. Devuelve [etiqueta, texto, x, y, ancho, alto, color, fondo, letra], como el original. */
export function medir() {
  const nodos = document.querySelectorAll("header, footer, section, h1, h2, h3, p, a, button, summary, input, canvas, dt, dd, .px");
  const lista = [];
  for (const el of nodos) {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    const s = getComputedStyle(el);
    const etiqueta = el.tagName.toLowerCase();
    const contiene = ["header", "footer", "section", "div", "canvas", "input", "details"].includes(etiqueta);
    const vivo = el.closest("[aria-live], output");
    lista.push([
      etiqueta,
      contiene || vivo ? "" : (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 70),
      Math.round(r.x + scrollX), Math.round(r.y + scrollY), Math.round(r.width), Math.round(r.height),
      contiene ? "" : s.color, s.backgroundColor,
      contiene ? "" : `${s.fontSize} ${s.fontWeight} ${s.fontFamily.split(",")[0].replace(/"/g, "")}`
    ]);
  }
  return { alto: document.documentElement.scrollHeight, ancho: document.documentElement.scrollWidth, lista };
}

/** Parte la lista en secciones, con la altura contada desde el comienzo de cada una. */
export function secciones(lista) {
  const partes = [];
  let enSeccion = false, conControles = false;
  for (const fila of lista) {
    const [etiqueta, texto] = fila;
    if (["header", "section", "footer"].includes(etiqueta)) enSeccion = etiqueta !== "header";
    if (["header", "section", "footer"].includes(etiqueta) || (!enSeccion && ["h1", "h2"].includes(etiqueta)) || (etiqueta === "details" && !conControles) || !partes.length) {
      partes.push({ nombre: "", y: fila[3], filas: [] });
      if (etiqueta === "details") conControles = true; // los controles del playground, aparte del código
    }
    const parte = partes[partes.length - 1];
    if (!parte.nombre && (["h1", "h2", "header", "footer"].includes(etiqueta))) parte.nombre = texto || etiqueta;
    parte.filas.push(fila.map((v, i) => (i === 3 ? v - parte.y : v)));
  }
  return partes.map((p, i) => ({ ...p, nombre: p.nombre || `parte ${i}` }));
}

/** Corre dentro de la página. Problemas que no dependen de las medidas del diseño. */
export function revisar(idioma) {
  const problemas = [];
  const sobra = document.documentElement.scrollWidth - innerWidth;
  if (sobra > 0) problemas.push(`se desborda a lo ancho: ${sobra} px`);
  if (document.documentElement.lang !== idioma) problemas.push(`lang es "${document.documentElement.lang}"`);
  for (const el of document.querySelectorAll("h1, h2, h3, p, button, summary, a, dt, dd, label, strong")) {
    if (el.clientWidth && el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).display !== "inline") {
      problemas.push(`texto cortado: "${el.textContent.trim().slice(0, 50)}"`);
    }
  }
  if (idioma === "en") {
    const textos = [];
    const paseo = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (paseo.nextNode()) if (!paseo.currentNode.parentElement.closest("script, style")) textos.push(paseo.currentNode.data);
    document.querySelectorAll("[aria-label]").forEach((el) => { if (el.lang !== "es") textos.push(el.getAttribute("aria-label")); });
    const espanol = /[áéíóúñ¿¡]|\b(el|los|las|una|con|para|que|del|cada|celdas?|píxel)\b/i;
    for (const x of textos) if (espanol.test(x.replace(/Nicolás/g, "")) && !/--cielo|--/.test(x)) problemas.push(`sin traducir: "${x.trim().slice(0, 60)}"`);
  }
  return problemas;
}
