import type { sistema as es } from "../es/sistema";

export const sistema: typeof es = {
  titulo: "Design system",
  bajada: "The site uses the palette of the landscape that the engine draws. As you scroll down, the background goes from night to sunset, and everything with an edge is made of pixels.",
  cielo: {
    nombre: "Sky",
    crema: (c) => `Cream text, contrast ${c}`,
    noche: (c) => `Night text, contrast ${c}`,
    tonos: [
      ["Night", "Hero and general background", "15.9"], ["Twilight", "Second section", "12.2"], ["Blue", "Third section", "8.9"],
      ["Petrol", "Fourth section", "7.3"], ["Turquoise", "Light section", "8.2"], ["Sun", "Page footer", "13.5"]
    ]
  },
  color: {
    titulo: "Color",
    texto: "The sky paints sections, not controls. Accents mark what you can touch. In code, language keywords are orange, strings are green #a5e39a and functions are cyan.",
    muestras: [
      ["Cyan", "Main action and active element"], ["Orange", "Slider thumb, focus and actions inside a demo"],
      ["Cream", "Option names and hover state"], ["Panel", "Background of demos and controls"], ["Control", "Secondary button"],
      ["Line", "Dividers and tracks"], ["Ink", "Text on dark backgrounds"], ["Soft ink", "Supporting text"]
    ]
  },
  tipografia: {
    titulo: "Typography",
    filas: [
      ["Pixels", "Pixelify Sans 700, 48 to 112 px, 0.96", "Page title. Only one per page."],
      ["Two engines", "Pixelify Sans 700, 34 to 64 px, 1", "Section title."],
      ["The shape turns into points", "Outfit 600, 23 to 34 px, 1.2", "Subtitles. Pixelify never goes below 34 px."],
      ["Each pixel chases its target with a spring and a brake.", "Outfit 400, 18 px, 1.55", "Text. Lead paragraphs use 21 px, and no line is longer than 40 em."],
      ["field.setProgress(1);", "JetBrains Mono 400, 15 px, 1.7", "Code and option names."]
    ]
  },
  espacio: { titulo: "Spacing", texto: "6 and 10 join parts of the same control. 16 and 28 separate elements. 44 separates groups, and 72 and 88 are the space above and below a section." },
  forma: {
    titulo: "Shape",
    textos: [
      "Nothing has rounded corners. Buttons, demos and panels lose a 6 px square at each corner. Text fields stay straight, with a 2 px border.",
      "Between two sections there is a 16 px strip checkered with both colors. There are no shadows or gradients."
    ]
  },
  controles: {
    titulo: "Controls",
    botones: { titulo: "Buttons", principal: "Primary", secundario: "Secondary", demo: "In a demo", texto: "One primary button per section. They are 54 px tall on the page and 48 inside a demo." },
    estados: { titulo: "States", pasar: "Hover", foco: "Focused", texto: "The focus ring goes inwards, because the clipped corners would hide an outer one." },
    opciones: { titulo: "Options", nombre: "Example options", lista: ["Waves", "Perlin", "Cells"], texto: "To pick one of a few, or to turn several on and off. The active one is cyan." },
    deslizador: { titulo: "Slider", nombre: "Spacing", texto: "It always shows its value. The thumb is a 24 px orange pixel with a touch area 44 px tall." },
    campo: { titulo: "Text field", nombre: "Text mask", texto: "The label is always above it, in plain sight." },
    demo: { titulo: "Demo", texto: "It uses the values of the two previous controls. It moves on its own and hands control over to your pointer." }
  },
  movimiento: {
    titulo: "Motion",
    textos: [
      "What moves is the engine. The interface changes state without animating, so it does not compete with the demos.",
      "A shape holds still for 1.4 seconds and takes 2.6 to turn into the next one. If someone uses a control, the automatic tour stops.",
      "With reduced motion, demos stay still and progress jumps from one finished shape to another. Demos that leave the screen are paused."
    ]
  },
  marca: { titulo: "Brand", texto: "A K coming apart: the stem stays put, like the grid, and the arms fly off, like the field. It works from 36 px wide and takes no effects." },
  tokens: { titulo: "Tokens", texto: "The same values as CSS variables, to start building the site in code." }
};
