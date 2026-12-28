import type { componentes as es } from "../es/componentes";

export const componentes: typeof es = {
  titulo: "Components",
  bajada: "Every demo on this page runs on the library. They move on their own so you can see the effect; when your pointer goes over one, you are in control.",
  enEstaPagina: "On this page",
  enlaces: { react: "Pieces", presets: "Presets", efectos: "Effects", formas: "3D shapes", hooks: "Hooks and functions" },
  piezas: {
    titulo: "Main pieces",
    lista: [
      {
        nombre: "PixelGrid", paquete: "@kinepix/react", demo: "Grid with the word HELLO appearing letter by letter",
        texto: "The most direct way to add a grid in React. Each feature is a prop that takes `true`, `false` or an object with its values.",
        opciones: [["preset", "Starting point: one of the four presets"], ["text, image", "What the cells draw"], ["sequence", "Texts and images that turn into each other"], ["hover, ripple", "Reaction to the pointer and ripples; on by default"]]
      },
      {
        nombre: "PixelGrid with content", paquete: "@kinepix/react",
        texto: "Whatever you put inside goes over the grid. Buttons work, and the background keeps reacting.",
        opciones: [["ref", "To send ripples and control the sequence"], ["onRipple", "Called after each ripple from the pointer"], ["appear", "Shows up as it enters the screen"]]
      },
      {
        nombre: "createPixelGrid", paquete: "kinepix",
        texto: "The same grid without React, with one call. Pass it a canvas, or any element to draw behind its content.",
        opciones: [["setOptions()", "Replaces all the options without restarting the grid"], ["stop(), start()", "Freezes and resumes the animation"], ["destroy()", "Leaves the page as it was"]]
      },
      {
        nombre: "Engine", paquete: "@kinepix/core", demo: "Bouncing squares, drawn by a custom entity",
        texto: "The engine alone, without a grid. You add your own entities with update and render.",
        opciones: [["addEntity()", "Adds an entity to the scene"], ["quality", "low, medium or high"], ["start(), stop()", "Starts and stops the loop"]]
      },
      {
        nombre: "PixelField", paquete: "@kinepix/gpu/react", demo: "A text and a galaxy made of the same pixels",
        texto: "The WebGL2 field. Progress can be a number, a function or a ref that is read on every frame, without rendering React again.",
        opciones: [["shapes", "The list of shapes; create it outside the component"], ["progress", "From 0 to the last shape"], ["count", "Number of pixels, 80 thousand by default"], ["fallback", "What shows without WebGL2"]]
      }
    ],
    palabra: "HELLO",
    contenido: "HTML content",
    lanzar: "Send a ripple",
    encima: "Title on top"
  },
  presets: {
    titulo: "Presets",
    texto: "Here they all sit on the same texture. card-soft and card-ripple already bring their own; minimal and hero-image are meant to go with a text, an image or a texture.",
    demo: (n) => `Demo of the ${n} preset`,
    lista: {
      "minimal": ["Neutral background, without a strong reaction.", "Quiet backgrounds and surfaces"],
      "card-soft": ["The pointer moves cells aside, and all of them breathe a little.", "Panels and cards"],
      "card-ripple": ["Ripples on each click, with a medium reaction to the pointer.", "Cards that lead to an action"],
      "hero-image": ["The most expressive one, made for a text or image mask.", "Heroes"]
    }
  },
  efectos: {
    titulo: "Eleven effects for the grid",
    texto: "They are all off by default, and you can combine them. Under each one are its main options with their default values; in the demos, some are turned up so you can notice them.",
    demo: (n) => `Demo of ${n}`,
    copiar: (n) => `Copy the settings of ${n}`,
    lista: {
      dissolve: ["Dissolve", "Turns off random cells, for entrances and exits."],
      scanLineReveal: ["Scan line", "A band crosses the grid and lights up what it leaves behind."],
      shockwaveBurst: ["Shockwave", "A ring comes out of the point where you click."],
      paletteCycle: ["Palette cycle", "All the cells change color at the same time."],
      waveWobble: ["Wobble", "Shifts the cells with a traveling wave."],
      magneticTrail: ["Magnetic trail", "The path of the pointer keeps pulling for a moment."],
      chromaticBreathing: ["Color breathing", "Each cell changes color at its own pace."],
      glitchRgbSplit: ["Glitch", "On click, nearby cells jump and mix their colors."],
      gravityFallApart: ["Fall apart", "Cells that turn off fall instead of disappearing."],
      constellationConnect: ["Constellation", "Groups of active cells near the pointer glow brighter."],
      cursorSpotlight: ["Spotlight", "Darkens everything that is far from the pointer."]
    },
    combinar: "To combine them, try them together in the playground.",
    abrir: "Open the playground"
  },
  formas: {
    titulo: "Shapes for the field",
    grupo: "Type of shape",
    demo: "Demo of the chosen shape",
    archivo: "shapes.ts",
    textos: {
      textShape: "Text with volume. It waits for the font to load and adapts to the width of the canvas.",
      imageShape: "An image with its own colors. Transparent areas stay empty.",
      voxelShape: "A solid described by a function: for each point you return a color, or null if it is empty.",
      fieldShape: "A surface on a regular grid, like a sea or a piece of land.",
      shapeFromFunction: "Anything else: you add the points one by one, with their position, size and color."
    }
  },
  hooks: {
    titulo: "Hooks and functions",
    lista: [
      ["usePixelGrid", "The grid, when you want to render the canvas yourself. It applies changes without creating it again."],
      ["usePixelField", "The GPU field, when you want to render the canvas yourself."],
      ["useScrollProgress", "Turns the scroll of a section into progress for the field."],
      ["getScrollProgress", "The same without React, to move the sequence of a grid or a field."],
      ["defineEffect", "An effect of your own: it changes the size, position, opacity and color of the cells."]
    ]
  }
};
