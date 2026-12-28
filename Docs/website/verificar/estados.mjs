// Estados que se comparan y qué se mide de cada uno.
export const CAPITULOS = [
  "elegir", "bucle", "fases", "celdas", "influencias", "mascaras", "efectos",
  "formas", "orden", "progreso", "fuerzas", "buffers", "calidad", "accesibilidad"
];
export const ESTADOS = [
  { id: "inicio", ruta: "/" },
  { id: "playground-grilla", ruta: "/playground" },
  { id: "playground-campo", ruta: "/playground?motor=campo" },
  { id: "componentes", ruta: "/componentes" },
  { id: "sistema", ruta: "/sistema" },
  ...CAPITULOS.map((c) => ({ id: `wiki-${c}`, ruta: `/wiki/${c}` }))
];
export const ANCHOS = [1440, 390];

/** Corre dentro de la página. Devuelve [etiqueta, texto, x, y, ancho, alto, color, fondo, letra]. */
export function medir() {
  const nodos = document.querySelectorAll(
    "header, footer, section, h1, h2, h3, p, a, button, summary, input, canvas, dt, dd, .px"
  );
  const lista = [];
  for (const el of nodos) {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    const s = getComputedStyle(el);
    const etiqueta = el.tagName.toLowerCase();
    const contiene = ["header", "footer", "section", "div", "canvas", "input", "details"].includes(etiqueta);
    const vivo = el.closest('[aria-live], output');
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
