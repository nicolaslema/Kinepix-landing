import type { PixelGridOptions } from "kinepix";
import { EFECTOS, fxDemos, type Efecto } from "../../kinepix/efectos";

export const PALETAS = {
  Atardecer: ["#5fe0e0", "#2f97b5", "#ff9452", "#ffe0a3"],
  Bosque: ["#a5e39a", "#3fae7c", "#26837a", "#ffe39a"],
  Brasas: ["#ffe0a3", "#ffb067", "#ff8a55", "#d9623f"],
  Pizarra: ["#334155", "#475569", "#64748b"]
};
export type Paleta = keyof typeof PALETAS;
export const FORMAS = ["paisaje", "texto", "maquina", "mar", "planeta", "galaxia", "imagen"] as const;
export type Forma = (typeof FORMAS)[number];
export const MAX_FORMAS = 5;
export const FONDO = "#1b1e52";

export interface EstadoGrilla {
  paleta: Paleta; gap: number; ease: number;
  hover: "classic" | "reactive" | "no"; radio: number; iman: "no" | "attract" | "repel";
  ondas: boolean; vel: number; grosor: number; fuerza: number;
  respira: boolean; respVel: number;
  textura: "no" | "waves" | "perlin" | "cells" | "turbulence"; texFuerza: number;
  texto: string; reveal: "instant" | "typewriter";
  fx: Partial<Record<Efecto, boolean>>;
}
export const GRILLA: EstadoGrilla = {
  paleta: "Atardecer", gap: 10, ease: 0.12, hover: "classic", radio: 120, iman: "no", ondas: true, vel: 0.5, grosor: 50, fuerza: 30,
  respira: false, respVel: 1.6, textura: "perlin", texFuerza: 0.35, texto: "PIXEL", reveal: "instant", fx: { magneticTrail: true }
};
export interface EstadoCampo { formas: Forma[]; texto: string; count: number }
export const CAMPO: EstadoCampo = { formas: ["paisaje", "texto", "planeta", "galaxia"], texto: "KINEPIX", count: 40000 };

/** Lo que recibe la grilla de la demo, y también lo que se escribe en el código. */
export function opcionesGrilla(g: EstadoGrilla): PixelGridOptions {
  const o: PixelGridOptions = { colors: PALETAS[g.paleta], background: FONDO, gap: g.gap, expandEase: g.ease };
  if (g.texto.trim()) {
    o.text = { text: g.texto, fontFamily: '"Pixelify Sans"', ...(g.reveal === "typewriter" ? { reveal: { mode: "typewriter", charsPerSecond: 4, loop: true } } : {}) };
  }
  // El imán necesita que el puntero siga activo, aunque las celdas no crezcan
  if (g.hover === "reactive") o.hover = { mode: "reactive", radius: g.radio, interactionScope: "all", displace: 6 };
  else if (g.hover === "classic") o.hover = { radius: g.radio };
  else o.hover = g.iman === "no" ? false : { strength: 0 };
  if (g.iman !== "no") o.magnetic = { mode: g.iman, strength: 2, radius: g.radio };
  o.ripple = g.ondas ? { speed: g.vel, thickness: g.grosor, strength: g.fuerza } : false;
  if (g.respira) o.breathing = { speed: g.respVel, radius: 420, minOpacity: 0.3 };
  if (g.textura !== "no") o.noise = { pattern: g.textura, strength: g.texFuerza };
  for (const id of EFECTOS) {
    if (!g.fx[id]) continue;
    const { enabled: _, ...valores } = fxDemos[id].fx;
    Object.assign(o, { [id]: valores });
  }
  return o;
}

export const autoGrilla = (g: EstadoGrilla): "tap" | "orbit" => (g.fx.shockwaveBurst || g.fx.glitchRgbSplit ? "tap" : "orbit");

/** Agrega o saca una forma, siempre con una como mínimo y cinco como máximo. */
export function alternar(formas: Forma[], id: Forma): Forma[] {
  if (formas.includes(id)) return formas.length === 1 ? formas : formas.filter((x) => x !== id);
  return formas.length === MAX_FORMAS ? formas : [...formas, id];
}

/** Deja la imagen en la secuencia. Si ya está llena, reemplaza a la última. */
export const conImagen = (formas: Forma[]): Forma[] => (formas.includes("imagen") ? formas : [...formas.slice(0, MAX_FORMAS - 1), "imagen"]);
