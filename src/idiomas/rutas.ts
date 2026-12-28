export type Idioma = "en" | "es";
export type NombrePagina = "inicio" | "playground" | "componentes" | "wiki" | "sistema";

export const IDIOMAS: Idioma[] = ["en", "es"];
export const PAGINAS: NombrePagina[] = ["inicio", "playground", "componentes", "wiki", "sistema"];

/** Capítulos de la wiki en orden, con su nombre en la dirección de cada idioma. */
export const CAPITULOS = {
  elegir: "choosing",
  bucle: "loop",
  fases: "phases",
  celdas: "cells",
  influencias: "influences",
  mascaras: "masks",
  efectos: "effects",
  formas: "shapes",
  orden: "order",
  progreso: "progress",
  fuerzas: "forces",
  buffers: "buffers",
  calidad: "quality",
  accesibilidad: "accessibility"
} as const;
export type Capitulo = keyof typeof CAPITULOS;
export const LISTA_CAPITULOS = Object.keys(CAPITULOS) as Capitulo[];

export const SEGMENTOS: Record<Idioma, Record<NombrePagina, string>> = {
  en: { inicio: "/", playground: "/playground", componentes: "/components", wiki: "/wiki", sistema: "/system" },
  es: { inicio: "/es", playground: "/es/playground", componentes: "/es/componentes", wiki: "/es/wiki", sistema: "/es/sistema" }
};

export const nombreCapitulo = (idioma: Idioma, capitulo: Capitulo): string => (idioma === "es" ? capitulo : CAPITULOS[capitulo]);

export const buscarCapitulo = (idioma: Idioma, nombre: string | undefined): Capitulo | null =>
  LISTA_CAPITULOS.find((c) => nombreCapitulo(idioma, c) === nombre) ?? null;

/** Dirección de una página. La wiki sin capítulo lleva al primero. */
export const ruta = (idioma: Idioma, pagina: NombrePagina, capitulo: Capitulo = "elegir"): string =>
  pagina === "wiki" ? `${SEGMENTOS[idioma].wiki}/${nombreCapitulo(idioma, capitulo)}` : SEGMENTOS[idioma][pagina];

const sinBarra = (camino: string): string => camino.replace(/\/+$/, "") || "/";

export const idiomaDe = (camino: string): Idioma => (/^\/es(\/|$)/.test(camino) ? "es" : "en");

export interface Lugar { idioma: Idioma; pagina: NombrePagina; capitulo?: Capitulo }

/** Qué página es una dirección, o null si no es ninguna. */
export function lugarDe(camino: string): Lugar | null {
  const limpio = sinBarra(camino);
  const idioma = idiomaDe(limpio);
  const wiki = SEGMENTOS[idioma].wiki;
  if (limpio === wiki || limpio.startsWith(`${wiki}/`)) {
    return { idioma, pagina: "wiki", capitulo: buscarCapitulo(idioma, limpio.slice(wiki.length + 1)) ?? "elegir" };
  }
  const pagina = PAGINAS.find((p) => SEGMENTOS[idioma][p] === limpio);
  return pagina ? { idioma, pagina } : null;
}

export const PARAMETRO_MOTOR: Record<Idioma, { clave: string; grilla: string; campo: string }> = {
  en: { clave: "engine", grilla: "grid", campo: "field" },
  es: { clave: "motor", grilla: "grilla", campo: "campo" }
};

export const motorDe = (idioma: Idioma, busqueda: string): "grilla" | "campo" => {
  const { clave, campo } = PARAMETRO_MOTOR[idioma];
  return new URLSearchParams(busqueda).get(clave) === campo ? "campo" : "grilla";
};

export const busquedaMotor = (idioma: Idioma, motor: "grilla" | "campo"): string =>
  `?${PARAMETRO_MOTOR[idioma].clave}=${PARAMETRO_MOTOR[idioma][motor]}`;

/** La misma vista en otro idioma. Una dirección desconocida lleva al inicio. */
export function equivalente(direccion: string, destino: Idioma): string {
  const { pathname, search, hash } = new URL(direccion, "http://sitio");
  const lugar = lugarDe(pathname);
  if (!lugar) return ruta(destino, "inicio");
  const camino = ruta(destino, lugar.pagina, lugar.capitulo);
  const conMotor = lugar.pagina === "playground" && new URLSearchParams(search).has(PARAMETRO_MOTOR[lugar.idioma].clave);
  return camino + (conMotor ? busquedaMotor(destino, motorDe(lugar.idioma, search)) : "") + hash;
}

/** Todas las direcciones que se generan al compilar. */
export const todasLasRutas = (): string[] =>
  IDIOMAS.flatMap((idioma) =>
    PAGINAS.flatMap((pagina) => (pagina === "wiki" ? LISTA_CAPITULOS.map((c) => ruta(idioma, pagina, c)) : [ruta(idioma, pagina)]))
  );
