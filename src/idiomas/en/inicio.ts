import type { inicio as es } from "../es/inicio";

export const inicio: typeof es = {
  presentacion: "Introduction",
  sinGpu: "This browser does not have WebGL2. On your site, the fallback image would show here.",
  progreso: "Progress through the four shapes",
  formas: ["Landscape", "Title", "Machine", "Sea"],
  titulo: "Pixels that travel",
  bajada: "Kinepix is a web library with two engines: a 2D grid that reacts to the pointer, and a WebGL2 field where the same pixels turn from one shape into another.",
  playground: "Open the playground",
  comoFunciona: "See how it works",
  motores: {
    titulo: "Two engines, depending on what the pixels have to do",
    filas: ["Draws with", "Good for", "Transitions", "Packages"],
    grilla: {
      titulo: "Grid: they stay in place",
      texto: "`PixelGrid` changes the size, color and offset of each cell. Move your pointer over it.",
      datos: ["WebGL2 when it pays off, Canvas 2D otherwise", "Cards, buttons and backgrounds, several per page", "A timeline, or tied to the scroll", "kinepix and @kinepix/react"]
    },
    campo: {
      titulo: "Field: they cross from shape to shape",
      texto: "`PixelField` moves tens of thousands of pixels in 3D between texts, images and solids. Click to send a ripple.",
      datos: ["WebGL2, with a fallback image without it", "Heroes and scroll stories, one main scene", "You decide the progress, in both directions", "@kinepix/gpu, independent of the rest"]
    }
  },
  viaje: {
    titulo: "The journey of a pixel",
    texto: "None of them appears or disappears: each pixel keeps its number in every shape. These four decisions make it look like movement and not like noise.",
    pasos: [
      ["1. The shape turns into points", "A text, an image or a function becomes a list of positions and colors. Only the surface of a solid is kept, because the inside cannot be seen.", "Slice of a solid where only the voxels at the edge are generated"],
      ["2. They line up to travel in groups", "Points are sorted by their horizontal position plus a bit of randomness. This way, neighbors are still neighbors in the next shape.", "Pixels crossing in a group from a rectangle to a circle"],
      ["3. A spring carries them", "Each pixel chases its target with a spring and a brake. The pointer and the ripples are forces added to that one.", "Grid of pixels that moves away from the pointer and springs back"],
      ["4. The graphics card does the math", "Positions live in two buffers that take turns. JavaScript sends a few numbers per frame and never goes through the pixels.", "Two buffers taking turns to read and write"]
    ],
    wiki: "Read the full wiki"
  },
  codigo: {
    titulo: "From npm to your page",
    texto: "Kinepix is on npm. Install the package you are going to use, and a few lines put pixels on the screen.",
    nombre: "Example code",
    pestanas: [
      ["Install", "Terminal", "Each package brings what it needs. You can use the grid and the field together or on their own."],
      ["React", "Card.tsx", "A preset is enough to start: this one answers each click with a ripple. The content goes inside and is still plain HTML."],
      ["No framework", "grid.ts", "A single function. The grid goes behind the content of the element, and takes care of the size, the pointer and stopping off screen."],
      ["GPU", "field.ts", "Progress goes from 0 to the last shape. You can tie it to the scroll, a control or an animation."]
    ]
  },
  paquetes: {
    titulo: "Five packages: install only what you use",
    lista: {
      "kinepix": "The grid with a single function, no framework. Includes core and effects.",
      "@kinepix/core": "Loop, tasks by phase, scene, drawing and pointer. The base of the grid.",
      "@kinepix/effects": "The grid with its influences, masks, timeline and eleven effects.",
      "@kinepix/react": "The PixelGrid component and its hook, with the same options as kinepix.",
      "@kinepix/gpu": "The WebGL2 field, with no dependencies. It has its own React entry."
    },
    nota: (version) => `Size of the ESM module of each package, without its dependencies, compressed with gzip and not minified, version ${version}.`
  }
};
