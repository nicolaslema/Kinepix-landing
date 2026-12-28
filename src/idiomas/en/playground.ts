import type { playground as es } from "../es/playground";
import { componentes } from "./componentes";

export const playground: typeof es = {
  titulo: "Playground",
  motor: "Engine",
  motores: { grilla: "2D grid", campo: "GPU field" },
  vista: { grilla: "Grid preview", campo: "Field preview" },
  controles: "Controls",
  progreso: "Progress",
  acciones: { onda: "Send a ripple", inicio: "Back to start", pausar: "Pause tour", reproducir: "Play tour", pulso: "Send a pulse" },
  estado: {
    grilla: (celdas, activas, fps) => `${celdas} cells, ${activas} active, ${fps} fps`,
    campo: (pixeles, fps, ms) => `${pixeles} pixels, ${fps} fps, ${ms} ms of JavaScript per frame`
  },
  error: (motivo) => `The field could not start: ${motivo}`,
  noEsImagen: "That file could not be read as an image. Try another one.",
  codigo: {
    titulo: "The code of what you see",
    formato: "Code format",
    sinFramework: "No framework",
    archivos: { grilla: { React: "Background.tsx", js: "background.ts" }, campo: { React: "Hero.tsx", js: "hero.ts" } },
    componente: { grilla: "Background", campo: "Hero" },
    identidad: "Outside the component: shapes are compared by identity",
    rango: (fin) => `from 0 to ${fin}`,
    imagen: "/image.webp",
    respaldo: "/hero.webp",
    variables: { paisaje: "landscape", texto: "title", maquina: "machine", mar: "sea", planeta: "planet", galaxia: "galaxy", imagen: "picture" },
    funciones: { paisaje: "paintLandscape", maquina: "machineSolid", mar: "seaSurface", planeta: "planetSolid", galaxia: "spiral" }
  },
  grilla: {
    base: "Base", paleta: "Palette", paletas: { Atardecer: "Sunset", Bosque: "Forest", Brasas: "Embers", Pizarra: "Slate" },
    separacion: "Space between cells", crecimiento: "Growth speed",
    texto: "Text", mascara: "Text mask", aparicion: "Entrance", instant: "All at once", typewriter: "Letter by letter",
    puntero: "Pointer", reaccion: "Reaction", classic: "Grow", reactive: "Move aside", nada: "Nothing",
    iman: "Magnet", no: "No", si: "Yes", attract: "Pulls", repel: "Pushes", radio: "Radius",
    efectos: "Effects", efectosNota: "They always apply in this order, from left to right.", activos: "Active",
    textura: "Texture", patron: "Pattern", ninguno: "None", waves: "Waves", perlin: "Perlin", cells: "Cells", turbulence: "Turbulence", fuerza: "Strength",
    ondasClic: "Ripples on click", ondas: "Ripples", velocidad: "Speed", grosor: "Thickness",
    respiracion: "Breathing"
  },
  efecto: (id) => componentes.efectos.lista[id][0],
  campo: {
    formas: "Shapes", formasNota: "Choose from one to five. The tour follows the order in which you add them.", secuencia: "Sequence",
    nombres: { paisaje: "Landscape", texto: "Text", maquina: "Machine", mar: "Sea", planeta: "Planet", galaxia: "Galaxy", imagen: "Image" },
    textoImagen: "Text and image", texto: "Text", imagen: "Your image (it never leaves your browser)",
    cantidad: "Number of pixels", pixeles: "Pixels", mil: (n) => `${n}k`,
    cantidadNota: "More pixels mean more detail and more work for the graphics card. If the speed stays low, the engine lowers the count on its own."
  }
};
