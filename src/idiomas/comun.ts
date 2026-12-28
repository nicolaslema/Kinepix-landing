import type { TextosDibujo } from "../kinepix/textos";
import type { Capitulo, Idioma, NombrePagina } from "./rutas";

interface Meta { titulo: string; descripcion: string }

const es = {
  marca: "Kinepix, inicio",
  principal: "Principal",
  idioma: "Idioma",
  paginas: { inicio: "Inicio", playground: "Playground", componentes: "Componentes", wiki: "Wiki", sistema: "Sistema" } as Record<NombrePagina, string>,
  pie: {
    lema: "Píxeles interactivos para la web. Proyecto de Nicolás Lema, con licencia MIT.",
    sitio: "Sitio",
    sistema: "Sistema de diseño",
    repositorio: "Repositorio",
    codigo: "Código en GitHub",
    guia: (paquete: string) => `Guía de ${paquete}`,
    historial: "Historial de cambios"
  },
  copiar: "Copiar",
  copiado: "Copiado",
  codigo: "Código",
  pausar: "Pausar",
  reproducir: "Reproducir",
  isotipo: "Isotipo de Kinepix",
  noExiste: { titulo: "Esta página no existe", volver: "Ir al inicio" },
  capitulos: {
    elegir: "Elegir un motor", bucle: "El bucle de paso fijo", fases: "Las fases de un cuadro", celdas: "La celda por dentro",
    influencias: "Influencias", mascaras: "Máscaras y línea de tiempo", efectos: "La cadena de efectos", formas: "De forma a puntos",
    orden: "El orden de la bandada", progreso: "Progreso y salida escalonada", fuerzas: "Las fuerzas", buffers: "Dos buffers que se turnan",
    calidad: "Calidad que se adapta", accesibilidad: "Movimiento y respaldo"
  } as Record<Capitulo, string>,
  meta: {
    inicio: { titulo: "Kinepix, píxeles interactivos para la web", descripcion: "Kinepix es una librería para la web con dos motores: una grilla 2D que reacciona al puntero y un campo WebGL2 donde los mismos píxeles pasan de una forma a otra." },
    playground: { titulo: "Playground, Kinepix", descripcion: "Mové los controles y copiá el código." },
    componentes: { titulo: "Componentes, Kinepix", descripcion: "Cada demo de esta página corre con la librería." },
    sistema: { titulo: "Sistema de diseño, Kinepix", descripcion: "La web usa la paleta del paisaje que dibuja el motor." }
  } as Record<Exclude<NombrePagina, "wiki">, Meta>,
  dibujo: {
    cuadros: "Cuadros de la pantalla",
    pasos: "Pasos de simulación",
    acumulador: "Acumulador",
    ultimoCuadro: (n, alpha) => `último cuadro: ${n} ${n === 1 ? "paso" : "pasos"}, alpha ${alpha.toFixed(2).replace(".", ",")}`,
    progreso: "progress",
    avance: "avance del píxel",
    semillas: "seed 0 sale primero, seed 1 al final",
    seLee: "se lee",
    seEscribe: "se escribe",
    unPaso: "un paso",
    intercambio: "Se intercambian los papeles"
  } as TextosDibujo
};

const en: typeof es = {
  marca: "Kinepix, home",
  principal: "Main",
  idioma: "Language",
  paginas: { inicio: "Home", playground: "Playground", componentes: "Components", wiki: "Wiki", sistema: "System" },
  pie: {
    lema: "Interactive pixels for the web. A project by Nicolás Lema, under the MIT license.",
    sitio: "Site",
    sistema: "Design system",
    repositorio: "Repository",
    codigo: "Code on GitHub",
    guia: (paquete) => `${paquete} guide`,
    historial: "Changelog"
  },
  copiar: "Copy",
  copiado: "Copied",
  codigo: "Code",
  pausar: "Pause",
  reproducir: "Play",
  isotipo: "Kinepix logo mark",
  noExiste: { titulo: "This page does not exist", volver: "Go to the home page" },
  capitulos: {
    elegir: "Choosing an engine", bucle: "The fixed-step loop", fases: "The phases of a frame", celdas: "Inside a cell",
    influencias: "Influences", mascaras: "Masks and timeline", efectos: "The effect chain", formas: "From shape to points",
    orden: "The order of the flock", progreso: "Progress and staggered start", fuerzas: "The forces", buffers: "Two buffers taking turns",
    calidad: "Quality that adapts", accesibilidad: "Motion and fallback"
  },
  meta: {
    inicio: { titulo: "Kinepix, interactive pixels for the web", descripcion: "Kinepix is a web library with two engines: a 2D grid that reacts to the pointer, and a WebGL2 field where the same pixels turn from one shape into another." },
    playground: { titulo: "Playground, Kinepix", descripcion: "Move the controls and copy the code." },
    componentes: { titulo: "Components, Kinepix", descripcion: "Every demo on this page runs on the library." },
    sistema: { titulo: "Design system, Kinepix", descripcion: "The site uses the palette of the landscape that the engine draws." }
  },
  dibujo: {
    cuadros: "Screen frames",
    pasos: "Simulation steps",
    acumulador: "Accumulator",
    ultimoCuadro: (n, alpha) => `last frame: ${n} ${n === 1 ? "step" : "steps"}, alpha ${alpha.toFixed(2)}`,
    progreso: "progress",
    avance: "pixel travel",
    semillas: "seed 0 leaves first, seed 1 last",
    seLee: "being read",
    seEscribe: "being written",
    unPaso: "one step",
    intercambio: "They swap roles"
  }
};

export const comun: Record<Idioma, typeof es> = { es, en };
