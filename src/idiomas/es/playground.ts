import { componentes } from "./componentes";

const efecto = (id: keyof typeof componentes.efectos.lista) => componentes.efectos.lista[id][0];

export const playground = {
  titulo: "Playground",
  motor: "Motor",
  motores: { grilla: "Grilla 2D", campo: "Campo GPU" },
  vista: { grilla: "Vista previa de la grilla", campo: "Vista previa del campo" },
  controles: "Controles",
  progreso: "Progreso",
  acciones: { onda: "Lanzar onda", inicio: "Volver al inicio", pausar: "Pausar recorrido", reproducir: "Reproducir recorrido", pulso: "Lanzar pulso" },
  estado: {
    grilla: (celdas: string, activas: string, fps: string) => `${celdas} celdas, ${activas} activas, ${fps} fps`,
    campo: (pixeles: string, fps: string, ms: string) => `${pixeles} píxeles, ${fps} fps, ${ms} ms de JavaScript por cuadro`
  },
  error: (motivo: string) => `No se pudo iniciar el campo: ${motivo}`,
  noEsImagen: "Ese archivo no se pudo leer como imagen. Probá con otro.",
  codigo: {
    titulo: "El código de lo que ves",
    formato: "Formato del código",
    sinFramework: "Sin framework",
    archivos: { grilla: { React: "Fondo.tsx", js: "fondo.ts" }, campo: { React: "Portada.tsx", js: "portada.ts" } },
    componente: { grilla: "Fondo", campo: "Portada" },
    identidad: "Fuera del componente: las formas se comparan por identidad",
    rango: (fin: number) => `de 0 a ${fin}`,
    imagen: "/imagen.webp",
    respaldo: "/portada.webp",
    variables: { paisaje: "paisaje", texto: "texto", maquina: "maquina", mar: "mar", planeta: "planeta", galaxia: "galaxia", imagen: "imagen" },
    funciones: { paisaje: "pintarPaisaje", maquina: "solidoMaquina", mar: "superficieMar", planeta: "solidoPlaneta", galaxia: "espiral" }
  },
  grilla: {
    base: "Base", paleta: "Paleta", paletas: { Atardecer: "Atardecer", Bosque: "Bosque", Brasas: "Brasas", Pizarra: "Pizarra" },
    separacion: "Separación entre celdas", crecimiento: "Velocidad de crecimiento",
    texto: "Texto", mascara: "Máscara de texto", aparicion: "Aparición", instant: "De una vez", typewriter: "Letra por letra",
    puntero: "Puntero", reaccion: "Reacción", classic: "Crecer", reactive: "Apartarse", nada: "Nada",
    iman: "Imán", no: "No", si: "Sí", attract: "Atrae", repel: "Empuja", radio: "Radio",
    efectos: "Efectos", efectosNota: "Se aplican siempre en este orden, de izquierda a derecha.", activos: "Activos",
    textura: "Textura", patron: "Patrón", ninguno: "Ninguno", waves: "Ondas", perlin: "Perlin", cells: "Células", turbulence: "Turbulencia", fuerza: "Fuerza",
    ondasClic: "Ondas al hacer clic", ondas: "Ondas", velocidad: "Velocidad", grosor: "Grosor",
    respiracion: "Respiración"
  },
  efecto,
  campo: {
    formas: "Formas", formasNota: "Elegí de una a cinco. El recorrido sigue el orden en que las agregás.", secuencia: "Secuencia",
    nombres: { paisaje: "Paisaje", texto: "Texto", maquina: "Máquina", mar: "Mar", planeta: "Planeta", galaxia: "Galaxia", imagen: "Imagen" },
    textoImagen: "Texto e imagen", texto: "Texto", imagen: "Tu imagen (no sale de tu navegador)",
    cantidad: "Cantidad de píxeles", pixeles: "Píxeles", mil: (n: number) => `${n} mil`,
    cantidadNota: "Con más píxeles hay más detalle y más trabajo para la placa de video. Si la velocidad se mantiene baja, el motor reduce la cantidad solo."
  }
};
