export const sistema = {
  titulo: "Sistema de diseño",
  bajada: "La web usa la paleta del paisaje que dibuja el motor. A medida que bajás, el fondo pasa de la noche al atardecer, y todo lo que tiene borde está hecho con píxeles.",
  cielo: {
    nombre: "Cielo",
    crema: (c: string) => `Texto crema, contraste ${c}`,
    noche: (c: string) => `Texto noche, contraste ${c}`,
    tonos: [
      ["Noche", "Portada y fondo general", "15,9"], ["Crepúsculo", "Segunda sección", "12,2"], ["Azul", "Tercera sección", "8,9"],
      ["Petróleo", "Cuarta sección", "7,3"], ["Turquesa", "Sección clara", "8,2"], ["Sol", "Pie de página", "13,5"]
    ]
  },
  color: {
    titulo: "Color",
    texto: "El cielo pinta secciones y no controles. Los acentos marcan qué se puede tocar. En el código, las palabras del lenguaje van en naranja, los textos en verde #a5e39a y las funciones en cian.",
    muestras: [
      ["Cian", "Acción principal y elemento activo"], ["Naranja", "Perilla, foco y acción dentro de una demo"],
      ["Crema", "Nombres de opciones y estado al pasar"], ["Panel", "Fondo de demos y controles"], ["Control", "Botón secundario"],
      ["Línea", "Separadores y rieles"], ["Tinta", "Texto sobre fondos oscuros"], ["Tinta suave", "Texto de apoyo"]
    ]
  },
  tipografia: {
    titulo: "Tipografía",
    filas: [
      ["Píxeles", "Pixelify Sans 700, 48 a 112 px, 0,96", "Título de página. Uno solo por página."],
      ["Dos motores", "Pixelify Sans 700, 34 a 64 px, 1", "Título de sección."],
      ["La forma se vuelve puntos", "Outfit 600, 23 a 34 px, 1,2", "Subtítulos. Pixelify no baja de 34 px."],
      ["Cada píxel persigue su destino con un resorte y un freno.", "Outfit 400, 18 px, 1,55", "Texto. Las bajadas van a 21 px y ninguna línea pasa de 40 em."],
      ["field.setProgress(1);", "JetBrains Mono 400, 15 px, 1,7", "Código y nombres de opciones."]
    ]
  },
  espacio: { titulo: "Espacio", texto: "6 y 10 unen partes de un mismo control. 16 y 28 separan elementos. 44 separa grupos, y 72 y 88 son el aire de arriba y de abajo de una sección." },
  forma: {
    titulo: "Forma",
    textos: [
      "Nada tiene esquinas redondas. Botones, demos y paneles pierden un cuadrado de 6 px en cada esquina. Los campos de texto quedan rectos, con un borde de 2 px.",
      "Entre dos secciones va una franja de 16 px con cuadros de los dos colores. No hay sombras ni degradados."
    ]
  },
  controles: {
    titulo: "Controles",
    botones: { titulo: "Botones", principal: "Principal", secundario: "Secundario", demo: "En una demo", texto: "Uno principal por sección. Miden 54 px de alto en la página y 48 dentro de una demo." },
    estados: { titulo: "Estados", pasar: "Al pasar", foco: "Con foco", texto: "El foco va hacia adentro, porque el recorte de las esquinas taparía un borde exterior." },
    opciones: { titulo: "Opciones", nombre: "Ejemplo de opciones", lista: ["Ondas", "Perlin", "Células"], texto: "Para elegir una entre pocas, o para prender y apagar varias. La activa va en cian." },
    deslizador: { titulo: "Deslizador", nombre: "Separación", texto: "Siempre muestra su valor. La perilla es un píxel naranja de 24 px y se puede tocar en 44 px de alto." },
    campo: { titulo: "Campo de texto", nombre: "Máscara de texto", texto: "La etiqueta va siempre arriba y a la vista." },
    demo: { titulo: "Demo", texto: "Usa los valores de los dos controles anteriores. Se mueve sola y le cede el control al puntero." }
  },
  movimiento: {
    titulo: "Movimiento",
    textos: [
      "Lo que se mueve es el motor. La interfaz cambia de estado sin animarse, para no competir con las demos.",
      "Una forma se queda quieta 1,4 segundos y tarda 2,6 en pasar a la siguiente. Si alguien usa un control, el recorrido automático se detiene.",
      "Con movimiento reducido, las demos quedan quietas y el progreso salta de una forma terminada a otra. Las demos que salen de la pantalla se pausan."
    ]
  },
  marca: { titulo: "Marca", texto: "Una K que se desarma: el palo queda fijo, como la grilla, y los brazos salen volando, como el campo. Funciona desde 36 px de ancho y no lleva efectos." },
  tokens: { titulo: "Tokens", texto: "Los mismos valores como variables de CSS, para arrancar la web en código." }
};
