import type { wiki as es } from "../es/wiki";

export const wiki: typeof es = {
  ui: {
    grupos: ["Getting started", "Grid engine", "GPU engine", "In production"],
    hace: "What it does",
    porque: "Why it works this way",
    anterior: (n) => `Previous: ${n}`,
    siguiente: (n) => `Next: ${n}`,
    demoCampo: "A field running",
    lanzar: "Send a ripple",
    elegir: {
      pixeles: ["The pixels…", "stay in place", "change shape"],
      pagina: ["The page has…", "several elements", "one main element"],
      consejos: {
        grillaVarios: "Use the grid: it is light, and a page can hold several.",
        grillaUno: "Use the grid. With a single element you can raise its detail.",
        campoVarios: "Use the field, but a single one with several shapes: browsers limit how many WebGL contexts a page can have.",
        campoUno: "Use the field: it is made for that main scene. Prepare a fallback image."
      }
    },
    bucle: { velocidad: "Screen refresh rate", calidad: "Quality" },
    fases: [
      ["preUpdate", "Before simulating. A good place to read controls or prepare data for the simulation."],
      ["update", "The default phase for your simulation tasks. They receive the fixed length of the step."],
      ["Scene: update", "The engine updates its entities, like the grid. You cannot register tasks here: it happens between update and postUpdate."],
      ["postUpdate", "The simulation of this step is done. Use it to react to the result."],
      ["preRender", "The canvas is clean and nothing is drawn yet. This is the place for a background of your own."],
      ["render", "Drawing that goes under the entities, with the camera already applied."],
      ["Scene: render", "Each entity is drawn between its previous state and the current one, according to alpha."],
      ["postRender", "Everything is drawn. Panels and readings that sit on top go here."]
    ],
    influencias: { activas: "Active", lista: ["Pointer", "Ripples", "Texture", "Magnet"] },
    mascaras: { transicion: "Transition", duracion: "Duration", textos: ["HELLO", "PIXEL"] },
    efectos: {
      cadena: "The chain, in order",
      lista: ["Dissolve", "Scan line", "Shockwave", "Palette cycle", "Wobble", "Magnetic trail", "Color breathing", "Glitch", "Fall apart", "Constellation", "Spotlight"]
    },
    formas: { voxeles: "Voxels", superficie: "Surface only", todos: "All", archivo: "sphere.ts" },
    fasesArchivo: "tasks.ts",
    orden: { titulo: "Order of the points", kinepix: "The Kinepix way", azar: "Random" },
    progreso: "Progress",
    fuerzas: { resorte: "Spring", freno: "Brake", velocidad: "Speed of each pixel", ver: "Show", ocultar: "Hide", valores: "Engine values" },
    buffers: { velocidad: "Speed", lenta: "Slow", rapida: "Fast" },
    calidad: {
      velocidad: "Speed with 80 thousand pixels",
      causa: "The bottleneck is…",
      placa: "the graphics card",
      otra: "something else",
      medir: "Measure again",
      midiendo: "Measuring…",
      primera: (f) => `${f} frames per second. The first reading does not count, because it includes building the shapes.`,
      minimo: (f) => `${f} frames per second. It is already at the lowest level.`,
      baja: (f, n) => `${f} frames per second: low reading number ${n}.`,
      bien: (f) => `${f} frames per second. All good, nothing changes.`,
      vuelve: (n) => `Going down did not help: it returns to ${n} and stops adjusting.`,
      pasa: (n) => `Three low readings in a row: it moves to ${n} pixels.`
    },
    accesibilidad: { movimiento: "Motion", completo: "Full", reducido: "Reduced", siguiente: "Next shape" }
  },
  capitulos: {
    elegir: {
      titulo: "Grid or field?",
      bajada: "Kinepix comes with two engines that you use separately. What sets them apart is whether the pixels stay in place or travel.",
      demo: "A grid running",
      hace: ["The **grid** divides the canvas into fixed cells and changes their size, color and offset.", "The **field** has a fixed number of loose pixels in 3D and takes them from one shape to another."],
      porque: ["A grid is light, works in any browser, and a page can hold several.", "Moving tens of thousands of points one by one in JavaScript is too slow. That is why the field does the math on the graphics card, with WebGL2."],
      tabla: [["Grid", "kinepix or, with React, @kinepix/react"], ["Field", "@kinepix/gpu, which includes its React entry"]]
    },
    bucle: {
      titulo: "A step always takes the same time",
      bajada: "The simulation moves in equal steps, no matter how often the screen draws.",
      demo: "How screen frames relate to simulation steps",
      hace: ["Each frame adds the time that went by to an accumulator. While there is enough for a whole step, the simulation moves one step and subtracts it.", "What is left over is kept for the next frame. That fraction is called _alpha_, and it is used to draw between the previous state and the current one."],
      porque: ["With equal steps, an effect lasts the same on a 60 Hz screen and on a 144 Hz one.", "There is a limit of three steps per frame. If the device falls behind, the extra time is dropped: trying to catch up would slow it down even more."],
      tablaTitulo: "Quality profiles",
      tabla: [["low", "45 steps per second"], ["medium", "60 steps per second; the default"], ["high", "75 steps per second"]]
    },
    fases: {
      titulo: "Every task in its turn",
      bajada: "Six phases decide what happens first and what happens next within a frame. Pick one to see what it is for.",
      hace: ["You register a task with a name, a phase and a priority. Within a phase, tasks with a lower priority run first.", "The first four boxes are simulation and repeat on every step. The last four are drawing and run once per frame."],
      porque: ["Keeping simulation and drawing apart stops a reading or a control from slipping into the middle of a calculation.", "If you register a task with the same name again, it replaces the previous one instead of adding a duplicate."]
    },
    celdas: {
      titulo: "What each cell knows",
      bajada: "Move the pointer over the grid to read the numbers that the engine keeps for that cell right now.",
      demo: "Enlarged grid for inspecting cells",
      hace: ["`targetSize` is the size the cell wants to reach. `size` gets a little closer on every step, and that is where the smooth movement comes from.", "Offset and opacity also keep their previous value, to draw halfway between two steps."],
      porque: ["There is no object per cell. Each piece of data lives in its own list of numbers, side by side in memory, and going through them is much faster.", "Nothing new is created on each frame either, so the browser does not have to stop to clean up memory."],
      tablaTitulo: "Cell limit by level of detail",
      tabla: [["low", "120,000 cells"], ["medium", "200,000 cells"], ["high", "320,000 cells"]]
    },
    influencias: {
      titulo: "Many forces, a single size",
      bajada: "At rest, a cell measures zero. Everything you see on the grid is an influence making it grow.",
      demo: "Grid with influences that can be turned on and off",
      hace: ["On every step the target size goes back to zero, and each active influence adds its share: the pointer, the ripples, the texture and the masks.", "Each one states how it blends with the rest. Two masks together, for example, join by keeping the higher value."],
      porque: ["Since they all write to the same place, they combine without knowing about each other. Adding a new one does not mean touching the rest.", "Each influence goes only through the rectangle it can affect, not the whole grid."],
      tabla: [["hover", "Grow near the pointer, or move aside in reactive mode"], ["ripple", "A ring that expands from a point"], ["noise", "Moving texture: waves, perlin, cells or turbulence"], ["magnetic", "Pull cells towards the pointer, or push them away"]]
    },
    mascaras: {
      titulo: "Writing with cells",
      bajada: "A mask turns a text or an image into a weight for each cell. The timeline goes from one to the next.",
      demo: "Grid that alternates between the words HELLO and PIXEL",
      hace: ["The engine draws the text or the image on a hidden canvas and reads how much of each cell it covers. That value, from 0 to 1, multiplies the cell's size.", "Each step of the timeline shows a mask for a while and then makes the transition to the next one."],
      porque: ["Weights are computed once and reused while the mask does not change, because reading pixels from a canvas is slow.", "_dissolve_ uses a fixed seed: the order looks random, but it comes out the same every time."],
      tabla: [["morph", "Blends the weights of both masks; the default"], ["fade", "Lowers the opacity of one and raises the other"], ["dissolve", "Each cell changes at a different moment"], ["travel", "The lit pixels fly from one mask to the other"], ["holdMs", "How long each mask stays: 2,500 ms"]]
    },
    efectos: {
      titulo: "Eleven effects, always in the same order",
      bajada: "After the influences, each cell goes through this chain. Turn several on and watch how they add up.",
      demo: "Grid with the chosen effects",
      hace: ["Each effect receives the grid as the previous one left it, and can change size, color, offset or opacity.", "If two effects touch the same thing, the one further down the chain wins."],
      porque: ["With a fixed order, the same settings always look the same, no matter how you wrote them.", "The spotlight is the last of the eleven because it darkens what is already finished. Effects of your own, made with `defineEffect`, run after it."]
    },
    formas: {
      titulo: "Only the surface",
      bajada: "Before moving, each shape becomes a list of points. This is a slice of a hollow solid.",
      demo: "Slice of a solid with the voxels that are generated",
      hace: ["For each place in space, a function answers what color the solid is, or whether it is empty. The engine keeps the voxels that have an empty neighbor.", "The result always has the exact number of points. If the shape needs fewer, the spare ones wait out of view or become stars."],
      porque: ["Inner voxels cannot be seen, and spending points on them takes detail away from the surface.", "Building a shape takes processor time. That is why it is done in 6 ms turns: the page keeps responding, and the old shapes keep moving in the meantime."]
    },
    orden: {
      titulo: "Neighbors travel together",
      bajada: "Pixel number 500 is the same one in every shape. Whether the change looks good depends on who number 500 is in each of them.",
      demo: "Paths of the pixels between two shapes",
      hace: ["The points of each shape are sorted by their horizontal position, with a random shift of up to a quarter of a unit to each side.", "This way, what was on the left stays on the left, and the paths hardly cross."],
      porque: ["Without sorting, each pixel crosses the whole screen and the change looks like noise. Try the _Random_ option.", "The touch of randomness breaks the perfect line. Without it, you would see a curtain sweeping from side to side."]
    },
    progreso: {
      titulo: "They do not all leave at once",
      bajada: "You control a single number, the progress. Each pixel reads it with a slight delay that depends on its seed.",
      demo: "Travel curves of five pixels with different seeds",
      hace: ["The seed delays the start by up to 0.45 of the way. From there, each pixel takes 0.55 to arrive, starting and stopping smoothly.", "Around each whole number the shape stays still, from 0.88 to 1.12 for example, so there is time to see it."],
      porque: ["Since the movement depends only on the progress, it works the same forwards and backwards. That is why you can tie it to the scroll.", "The seed mixes the pixel's order with randomness: neighbors leave close together, but not in line."]
    },
    fuerzas: {
      titulo: "A spring and a brake",
      bajada: "Pixels do not jump to their target: they chase it. Move the pointer, click, and change the values.",
      demo: "Pixels that react to the pointer and return to their place",
      hace: ["The spring pulls towards the target, harder the further away the pixel is. The brake takes speed off all the time.", "The pointer pushes outwards and towards the camera. A click sends a ring that does the same as it advances."],
      porque: ["Adding forces avoids coordinating animations: if you move the pointer in the middle of a transition, both things live together.", "Each step lasts 33 ms at most. If the page freezes, the spring does not shoot off when it comes back."],
      tablaTitulo: "Engine values",
      tabla: [["Spring", "70"], ["Brake", "9.5"], ["Pointer", "26 sideways and 22 towards the camera"], ["Ripples", "Up to 4 at once, for 1.6 seconds"]]
    },
    buffers: {
      titulo: "Read from one, write to the other",
      bajada: "The position and speed of each pixel live in the memory of the graphics card. They never return to JavaScript while animating.",
      demo: "Two buffers alternating between reading and writing",
      hace: ["A _vertex shader_ reads the state from buffer A, computes a step and writes it to B. On the next frame it is the other way round. The technique is called _transform feedback_.", "Then, a single draw call paints all the points."],
      porque: ["The same buffer cannot be read and written at once; with two, each step starts from a complete state.", "JavaScript only sends the progress, the time, the pointer and little else. Its cost is almost the same with 10 thousand pixels as with 200 thousand."],
      tabla: [["State per pixel", "6 numbers: position and speed in 3D"], ["Memory with 80 thousand", "1.92 MB per buffer"], ["Calls per frame", "One to simulate and one to draw"]]
    },
    calidad: {
      titulo: "Step down once, never swing",
      bajada: "If the speed stays low, the field uses fewer pixels. Choose how fast the device runs and see what the engine decides.",
      hace: ["It measures frames per second every 700 ms. After three readings in a row below 45, it goes down one level: 60%, 35% and 20% of the requested count.", "It never uses fewer than 10 thousand pixels."],
      porque: ["It only goes down. If it also went up, a borderline device would keep switching between levels.", "If going down does not improve things by at least 10%, the problem is something else: a 30 Hz screen or a very busy page. Then it goes back one level and stops adjusting."],
      tabla: [["adaptive", "On; pass false to keep the count fixed"], ["onQualityChange", "Tells you the new count"], ["getStats()", "Count, frames per second and JavaScript time"]]
    },
    accesibilidad: {
      titulo: "For every person and device",
      bajada: "If someone asked their system for less motion, the field shows each shape finished and still.",
      demo: "Field with and without reduced motion",
      hace: ["With reduced motion there is no spin, swell, pulses or reaction to the pointer. Each change of progress goes straight to the nearest shape.", "The grid turns off breathing, ripples, magnet, jitter and tilt."],
      porque: ["A big animation can make people dizzy. Following the system preference is the default, not something to remember.", "Screen readers read the text that the grid draws. The field is decorative and stays hidden, unless you give it an `aria-label`."],
      tabla: [["Without WebGL2", "createPixelField throws an error; React shows fallback"], ["Out of view", "Both engines pause on their own"], ["Lost context", "The field recovers without any work from you"]]
    }
  }
};
