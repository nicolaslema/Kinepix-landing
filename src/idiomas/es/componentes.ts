import type { Efecto } from "../../kinepix/efectos";

export const componentes = {
  titulo: "Componentes",
  bajada: "Cada demo de esta página corre con la librería. Se mueven solas para que veas el efecto; cuando pasás el puntero, el control es tuyo.",
  enEstaPagina: "En esta página",
  enlaces: { react: "Piezas", presets: "Presets", efectos: "Efectos", formas: "Formas 3D", hooks: "Hooks y funciones" },
  piezas: {
    titulo: "Piezas principales",
    lista: [
      {
        nombre: "PixelGrid", paquete: "@kinepix/react", demo: "Grilla con la palabra HOLA que aparece letra por letra",
        texto: "La forma más directa de poner una grilla en React. Cada función es una prop que acepta `true`, `false` o un objeto con sus valores.",
        opciones: [["preset", "Punto de partida: uno de los cuatro presets"], ["text, image", "Lo que dibujan las celdas"], ["sequence", "Textos e imágenes que se convierten uno en otro"], ["hover, ripple", "Reacción al puntero y ondas; vienen activadas"]]
      },
      {
        nombre: "PixelGrid con contenido", paquete: "@kinepix/react",
        texto: "Lo que pongas adentro va encima de la grilla. Los botones funcionan y el fondo sigue reaccionando.",
        opciones: [["ref", "Para lanzar ondas y manejar la secuencia"], ["onRipple", "Avisa después de cada onda del puntero"], ["appear", "Aparece cuando entra en la pantalla"]]
      },
      {
        nombre: "createPixelGrid", paquete: "kinepix",
        texto: "La misma grilla sin React, con una llamada. Le pasás un canvas, o cualquier elemento y se dibuja detrás de su contenido.",
        opciones: [["setOptions()", "Reemplaza todas las opciones sin reiniciar la grilla"], ["stop(), start()", "Congela y continúa la animación"], ["destroy()", "Deja la página como estaba"]]
      },
      {
        nombre: "Engine", paquete: "@kinepix/core", demo: "Cuadrados que rebotan, dibujados por una entidad propia",
        texto: "El motor solo, sin grilla. Le agregás tus propias entidades con update y render.",
        opciones: [["addEntity()", "Suma una entidad a la escena"], ["quality", "low, medium o high"], ["start(), stop()", "Arranca y frena el bucle"]]
      },
      {
        nombre: "PixelField", paquete: "@kinepix/gpu/react", demo: "Texto y galaxia formados por los mismos píxeles",
        texto: "El campo WebGL2. El progreso puede ser un número, una función o una ref que se lee en cada cuadro, sin volver a dibujar React.",
        opciones: [["shapes", "La lista de formas; creala fuera del componente"], ["progress", "De 0 a la última forma"], ["count", "Cantidad de píxeles, 80 mil si no decís nada"], ["fallback", "Lo que se ve si no hay WebGL2"]]
      }
    ] as { nombre: string; paquete: string; demo?: string; texto: string; opciones: [string, string][] }[],
    palabra: "HOLA",
    contenido: "Contenido en HTML",
    lanzar: "Lanzar onda",
    encima: "Título encima"
  },
  presets: {
    titulo: "Presets",
    texto: "Acá se ven todos sobre la misma textura. card-soft y card-ripple ya traen una propia; minimal y hero-image están pensados para acompañar un texto, una imagen o una textura.",
    demo: (n: string) => `Demo del preset ${n}`,
    lista: {
      "minimal": ["Fondo neutro, sin una reacción marcada.", "Fondos y superficies tranquilas"],
      "card-soft": ["El puntero aparta las celdas y todas respiran un poco.", "Paneles y tarjetas"],
      "card-ripple": ["Ondas en cada clic, con una reacción media al puntero.", "Tarjetas que llevan a una acción"],
      "hero-image": ["La más expresiva, pensada para una máscara de texto o imagen.", "Portadas"]
    }
  },
  efectos: {
    titulo: "Once efectos para la grilla",
    texto: "Todos vienen apagados y se pueden combinar. Debajo de cada uno están sus opciones principales con el valor que traen; en las demos, algunas están subidas para que se note.",
    demo: (n: string) => `Demo de ${n}`,
    copiar: (n: string) => `Copiar la configuración de ${n}`,
    lista: {
      dissolve: ["Disolver", "Apaga celdas al azar, para apariciones y salidas."],
      scanLineReveal: ["Barrido", "Una franja recorre la grilla y enciende lo que deja atrás."],
      shockwaveBurst: ["Onda expansiva", "Un anillo sale del punto donde hacés clic."],
      paletteCycle: ["Ciclo de paleta", "Todas las celdas cambian de color al mismo tiempo."],
      waveWobble: ["Ondulación", "Desplaza las celdas con una onda que viaja."],
      magneticTrail: ["Estela magnética", "El recorrido del puntero sigue atrayendo por un momento."],
      chromaticBreathing: ["Respiración de color", "Cada celda cambia de color a su propio ritmo."],
      glitchRgbSplit: ["Interferencia", "Al hacer clic, las celdas cercanas saltan y mezclan colores."],
      gravityFallApart: ["Caída", "Las celdas que se apagan caen en lugar de desaparecer."],
      constellationConnect: ["Constelación", "Los grupos de celdas activas cerca del puntero brillan más."],
      cursorSpotlight: ["Foco del puntero", "Oscurece todo lo que queda lejos del puntero."]
    } as Record<Efecto, [string, string]>,
    combinar: "Para combinarlos, probalos juntos en el playground.",
    abrir: "Abrir el playground"
  },
  formas: {
    titulo: "Formas para el campo",
    grupo: "Tipo de forma",
    demo: "Demo de la forma elegida",
    archivo: "formas.ts",
    textos: {
      textShape: "Texto con volumen. Espera a que cargue la tipografía y se adapta al ancho del canvas.",
      imageShape: "Una imagen con sus propios colores. Las partes transparentes quedan vacías.",
      voxelShape: "Un sólido descrito por una función: para cada punto devolvés un color, o null si está vacío.",
      fieldShape: "Una superficie sobre una grilla regular, como un mar o un terreno.",
      shapeFromFunction: "Cualquier otra cosa: agregás los puntos uno por uno, con su posición, tamaño y color."
    }
  },
  hooks: {
    titulo: "Hooks y funciones",
    lista: [
      ["usePixelGrid", "La grilla cuando querés dibujar el canvas vos. Aplica los cambios sin volver a crearla."],
      ["usePixelField", "El campo GPU cuando querés dibujar el canvas vos."],
      ["useScrollProgress", "Convierte el scroll de una sección en progreso para el campo."],
      ["getScrollProgress", "Lo mismo sin React, para mover la secuencia de una grilla o un campo."],
      ["defineEffect", "Un efecto propio: cambia el tamaño, la posición, la opacidad y el color de las celdas."]
    ]
  }
};
