// Escenas y demos de la web de Kinepix. Todo corre con el motor real del repositorio.
import {
  createPixelField, textShape, voxelShape, fieldShape, imageShape, shapeFromFunction, CAMERA_DISTANCE,
  type Rgb, type Shape, type PixelField
} from "@kinepix/gpu";
import { sortedIndices } from "../../../packages/gpu/src/shapes/pack";
import { QualityController } from "../../../packages/gpu/src/quality";
import { Engine, Entity, type IRenderer } from "@kinepix/core";
import { PixelGridEffect, type PixelGridConfig, type PixelGridInfluenceOptions } from "@kinepix/effects";
import { createPixelPreset } from "../../../packages/react/src/presets";
import { landscape } from "../../../examples/prototype/landscape";
import { machine } from "../../../examples/prototype/machine";
import { waves } from "../../../examples/prototype/waves";
import * as P from "../../../examples/prototype/palette";

const FONT = '"Pixelify Sans"';
const reduced = () => !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/* ------------------------------------------------------------ escenas */
export const word = (text: string, offsetY = 0): Shape =>
  textShape({
    lines: (text.trim() || "KINEPIX").split("\n"),
    fontFamily: `${FONT},sans-serif`,
    colors: { edge: P.WHITE, top: P.CYAN, bottom: P.DEEP_CYAN, side: P.ORANGE, sideFar: P.DEEP_ORANGE },
    offsetY,
    rest: (b) => b.fillWithStars(P.STARS)
  });

const planet = voxelShape({
  scale: 0.86,
  sample(x, y, z) {
    const r = Math.hypot(x, y, z);
    if (r < 0.6) {
      const n = Math.sin(x * 7 + Math.sin(y * 6) * 1.5) + Math.sin(y * 9 + z * 5) * 0.8 + Math.sin(z * 8 - x * 3) * 0.6;
      if (Math.abs(y) > 0.5) return P.WHITE;
      return n > 0.75 ? P.CREAM : n > 0.25 ? P.NEAR_HILLS[0] : n > -0.2 ? P.CYAN : P.DEEP_CYAN;
    }
    const tilted = y + x * 0.28;
    const ring = Math.hypot(x, z);
    if (Math.abs(tilted) < 0.025 && ring > 0.72 && ring < 0.95) return ring < 0.8 ? P.ORANGE : ring < 0.86 ? P.PURPLE : P.CREAM;
    return null;
  },
  // Estrellas en una esfera: la forma gira, así que tienen que rodearla
  rest(b, { count, random }) {
    while (b.length < count) {
      const a = random() * 6.283, y = random() * 2 - 1, r = 1.3 + random() * 0.55, s = Math.sqrt(1 - y * y), q = random();
      b.add(Math.cos(a) * s * r, y * r, Math.sin(a) * s * r, 0.002 + random() * 0.0035, q > 0.8 ? P.ORANGE : q > 0.45 ? P.DEEP_CYAN : P.CREAM);
    }
  }
});

const galaxy = shapeFromFunction((b, { count, aspect, random }) => {
  const fit = Math.min(1, aspect * 0.8);
  const n = Math.floor(count * 0.86);
  for (let i = 0; i < n; i++) {
    const r = Math.pow(random(), 0.62) * 1.35;
    const arm = Math.floor(random() * 3) * 2.0944;
    const spread = (random() + random() + random() - 1.5) * (0.34 + 0.22 / (r + 0.3));
    const a = arm + r * 3.1 + spread;
    const h = (random() - 0.5) * 0.26 * Math.exp(-r * 2.4) + (random() - 0.5) * 0.03;
    const q = random();
    const color: Rgb = r < 0.2 ? P.SUN : r < 0.42 ? (q > 0.4 ? P.CREAM : P.ORANGE) : r < 0.85 ? (q > 0.55 ? P.ORANGE : q > 0.25 ? P.CYAN : P.PURPLE) : q > 0.4 ? P.DEEP_CYAN : q > 0.15 ? P.CYAN : P.PURPLE;
    b.add(Math.cos(a) * r * fit, h, Math.sin(a) * r * fit, 0.007 + random() * 0.008, color);
  }
  b.fillWithStars(P.STARS);
}, { tilt: [0.6, 0.35], spin: 0.18, pitch: 0.62 });

/** Dibujo propio en 16x16, para no depender de un archivo externo. */
function mateImage(): string {
  const rows = [
    "..............s.", ".............ss.", "............ss..", "...........ss...",
    "...ggGgggGgss...", ".ggGgggGgggsGgg.", "rrrrrrrrrrrrrrrr", "RrRrrrrrrrrrrRrR",
    ".noooooooooooon.", "noowwoooooooooon", "noww ooooooooddn".replace(" ", "o"), "nowoooooooooodd".padEnd(16, "n"),
    "noooooooooooodn.".replace(".", "n"), ".noooooooooddn..", "..nnoooooddnn...", "....nnnnnnn....."
  ];
  const c: Record<string, string> = { n: "#5a3f8a", o: "#ff9452", w: "#fff6e6", d: "#d9623f", r: "#ffe0a3", R: "#d9623f", s: "#5fe0e0", g: "#3fae7c", G: "#a5e39a" };
  const el = document.createElement("canvas");
  const k = 12;
  el.width = el.height = 16 * k;
  const g = el.getContext("2d")!;
  rows.forEach((row, y) => [...row].forEach((ch, x) => { if (c[ch]) { g.fillStyle = c[ch]; g.fillRect(x * k, y * k, k, k); } }));
  return el.toDataURL();
}
let image: Shape | null = null;
export const scenes = {
  paisaje: () => landscape,
  maquina: () => machine,
  mar: () => waves,
  planeta: () => planet,
  galaxia: () => galaxy,
  imagen: () => (image ??= imageShape({ src: mateImage(), scale: 0.72, rest: (b) => b.fillWithStars(P.STARS) })),
  texto: (t = "KINEPIX") => word(t)
};

/* ------------------------------------------------------------ montaje del campo GPU */
export async function fontReady() {
  try {
    await Promise.race([
      Promise.all([document.fonts.load(`700 80px ${FONT}`, "KINEPIX"), document.fonts.load("500 14px Outfit", "a")]),
      new Promise((r) => setTimeout(r, 1800))
    ]);
  } catch { /* sigue con la fuente de respaldo */ }
}

export interface FieldHandle { field: PixelField; destroy(): void }
export function mountField(canvas: HTMLCanvasElement, options: {
  shapes: Shape[]; count?: number; background?: string; progress?: number; onError?: (e: Error) => void; pointer?: boolean;
}): FieldHandle | null {
  let field: PixelField;
  try {
    field = createPixelField({ canvas, count: 30000, background: "#15183f", maxPixelRatio: 1.75, ...options });
  } catch (e) {
    options.onError?.(e as Error);
    return null;
  }
  const local = (e: PointerEvent): [number, number] => {
    const r = canvas.getBoundingClientRect();
    return [((e.clientX - r.left) * canvas.clientWidth) / (r.width || 1), ((e.clientY - r.top) * canvas.clientHeight) / (r.height || 1)];
  };
  const inside = ([x, y]: [number, number]) => x >= 0 && y >= 0 && x <= canvas.clientWidth && y <= canvas.clientHeight;
  const move = (e: PointerEvent) => { const p = local(e); field.setPointer(inside(p) ? p : null); };
  const down = (e: PointerEvent) => {
    if ((e.target as Element)?.closest?.("button,a,input,label,select,textarea")) return;
    const p = local(e);
    if (inside(p)) field.pulse(p);
  };
  addEventListener("pointermove", move, { passive: true });
  addEventListener("pointerdown", down, { passive: true });
  let timer = 0;
  const ro = new ResizeObserver(() => {
    clearTimeout(timer);
    timer = window.setTimeout(() => field.resize(canvas.clientWidth, canvas.clientHeight), 100);
  });
  ro.observe(canvas);
  field.start();
  return {
    field,
    destroy() {
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
      ro.disconnect();
      clearTimeout(timer);
      field.destroy();
    }
  };
}

/* ------------------------------------------------------------ montaje de la grilla 2D */
type Auto = "none" | "orbit" | "tap" | "sweep";
export interface GridOptions { config: PixelGridConfig; influences?: PixelGridInfluenceOptions; auto?: Auto; background?: string; quality?: "low" | "medium" | "high" }
export function mountGrid(canvas: HTMLCanvasElement, initial: GridOptions) {
  let opts = initial;
  let w = Math.max(40, canvas.clientWidth), h = Math.max(40, canvas.clientHeight);
  const engine = new Engine({ canvas, width: w, height: h, clearColor: opts.background ?? "#1b1e52", quality: opts.quality ?? "medium", devicePixelRatio: Math.min(2, devicePixelRatio || 1) });
  const css = () => { canvas.style.width = "100%"; canvas.style.height = "100%"; };
  css();
  const mouse = { x: -9999, y: -9999, inside: false, down: false };
  const source = { mouse, setClearColor: (c: string | null) => engine.setClearColor(c) };
  let effect: PixelGridEffect;
  let t = 0, real = false, lastReal = -1e9, tapAt = 600;

  // El recorrido automático muestra el efecto hasta que llega el puntero de verdad
  engine.getScheduler().add("piloto", (dt: number) => {
    t += dt;
    if (engine.mouse.inside) {
      real = true; lastReal = t;
      const r = canvas.getBoundingClientRect();
      const k = canvas.clientWidth / (r.width || 1);
      Object.assign(mouse, { x: engine.mouse.x * k, y: engine.mouse.y * k, inside: true, down: engine.mouse.down });
      return;
    }
    const auto = opts.auto ?? "orbit";
    if (auto === "none" || reduced() || (real && t - lastReal < 900)) {
      Object.assign(mouse, { x: -9999, y: -9999, inside: false, down: false });
      return;
    }
    const s = t * 0.001;
    const x = w * (0.5 + 0.34 * Math.sin(s * 1.1)), y = h * (0.5 + 0.26 * Math.sin(s * 1.7 + 0.6));
    if (auto === "tap") {
      if (t > tapAt + 140) tapAt = t + 1500;
      const down = t >= tapAt;
      Object.assign(mouse, { x, y, inside: true, down });
    } else if (auto === "sweep") {
      Object.assign(mouse, { x: w * (0.5 + 0.44 * Math.sin(s * 1.5)), y: h * 0.5, inside: true, down: false });
    } else Object.assign(mouse, { x, y, inside: true, down: false });
  }, { phase: "preUpdate" });

  const build = () => {
    const old = effect ? (effect as any).cellBuffer : null, oldColors = effect ? String((effect as any).config.colors) : "";
    if (effect) engine.removeEntity(effect);
    engine.setClearColor(opts.background ?? "#1b1e52");
    effect = new PixelGridEffect(source, w, h, opts.config, { hover: true, ripple: true, organic: false, ...opts.influences });
    engine.addEntity(effect);
    // Al mover un control, las celdas siguen desde donde estaban
    const b = (effect as any).cellBuffer;
    if (old && old.count === b.count) {
      for (const k of ["size", "previousSize", "breathPhase", "breathOffset"]) b[k].set(old[k]);
      if (oldColors === String(opts.config.colors)) for (let i = 0; i < b.count; i++) b.color[i] = b.baseColor[i] = old.baseColor[i];
    }
  };
  build();
  const ro = new ResizeObserver(() => {
    const nw = canvas.clientWidth, nh = canvas.clientHeight;
    if (nw < 10 || nh < 10 || (nw === w && nh === h)) return;
    w = nw; h = nh;
    engine.resize(w, h);
    css();
    build(); // las máscaras se centran de nuevo
  });
  ro.observe(canvas);
  const io = new IntersectionObserver((e) => (e[e.length - 1].isIntersecting ? engine.start() : engine.stop()));
  io.observe(canvas);
  return {
    engine,
    get effect() { return effect; },
    size: () => ({ w, h }),
    mouse,
    set(next: Partial<GridOptions>) { opts = { ...opts, ...next }; build(); },
    ripple(x = w / 2, y = h / 2) { effect.triggerRipple(x, y); },
    stats: () => ({ fps: engine.getFPS(), ...effect.getDebugSnapshot() }),
    /** Lee la celda que está debajo del puntero, tal como la guarda el motor. */
    cell() {
      const b = (effect as any).cellBuffer;
      const rows = Math.ceil(h / b.gap);
      const col = clamp(Math.floor(mouse.x / b.gap), 0, Math.ceil(w / b.gap) - 1);
      const row = clamp(Math.floor(mouse.y / b.gap), 0, rows - 1);
      let i = col * rows + row;
      if (Math.abs(b.x[i] - col * b.gap) > 0.5 || Math.abs(b.y[i] - row * b.gap) > 0.5) {
        for (let k = 0; k < b.count; k++) if (Math.abs(b.x[k] - col * b.gap) < 0.5 && Math.abs(b.y[k] - row * b.gap) < 0.5) { i = k; break; }
      }
      return mouse.inside ? { i, x: b.x[i], y: b.y[i], gap: b.gap, size: b.size[i], targetSize: b.targetSize[i], offsetX: b.offsetX[i], offsetY: b.offsetY[i], opacity: b.opacity[i], color: b.color[i], count: b.count } : null;
    },
    destroy() { ro.disconnect(); io.disconnect(); engine.destroy(); }
  };
}

/* ------------------------------------------------------------ dibujos de la wiki */
type Ctx = CanvasRenderingContext2D;
interface Frame { g: Ctx; w: number; h: number; dt: number; t: number; mouse: { x: number; y: number; on: boolean; down: boolean } }
function sketch(canvas: HTMLCanvasElement, draw: (f: Frame) => void) {
  const g = canvas.getContext("2d")!;
  const mouse = { x: 0, y: 0, on: false, down: false };
  let w = 1, h = 1, id = 0, last = 0, t = 0, seen = true;
  const size = () => {
    const r = Math.min(2, devicePixelRatio || 1);
    w = canvas.clientWidth || 1; h = canvas.clientHeight || 1;
    canvas.width = Math.round(w * r); canvas.height = Math.round(h * r);
    g.setTransform(r, 0, 0, r, 0, 0);
  };
  const paint = (dt: number) => { g.clearRect(0, 0, w, h); draw({ g, w, h, dt, t, mouse }); mouse.down = false; };
  const loop = (now: number) => {
    id = 0;
    const dt = clamp((now - last) / 1000, 0, 0.033);
    last = now; t += dt;
    paint(dt);
    if (seen && !reduced()) id = requestAnimationFrame(loop);
  };
  const wake = () => { if (!id && seen) { last = performance.now(); id = requestAnimationFrame(loop); } };
  const at = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - r.left) * w) / (r.width || 1); mouse.y = ((e.clientY - r.top) * h) / (r.height || 1); mouse.on = true;
  };
  canvas.addEventListener("pointermove", at);
  canvas.addEventListener("pointerdown", (e) => { at(e); mouse.down = true; });
  canvas.addEventListener("pointerleave", () => (mouse.on = false));
  const ro = new ResizeObserver(() => { size(); paint(0); });
  ro.observe(canvas);
  const io = new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; if (seen) wake(); });
  io.observe(canvas);
  size(); paint(0);
  return { poke: wake, destroy() { cancelAnimationFrame(id); id = 0; seen = false; ro.disconnect(); io.disconnect(); } };
}

const C = { bg: "#15183f", panel: "#1b1e52", line: "#3d4594", ink: "#fff6e6", mute: "#b9bfe6", cy: "#5fe0e0", dcy: "#2f97b5", or: "#ff9452", dor: "#d9623f", cr: "#ffe0a3", pu: "#8f73c9" };
const label = (g: Ctx, text: string, x: number, y: number, color = C.mute, size = 14, align: CanvasTextAlign = "left", weight = 500) => {
  g.fillStyle = color; g.font = `${weight} ${size}px Outfit,system-ui,sans-serif`; g.textAlign = align; g.textBaseline = "middle"; g.fillText(text, x, y);
};
/** La misma función que TRANSITION en gl/shaders/transition.ts */
export const transition = (seed: number, p: number) => {
  const s = seed * 0.45, x = clamp((p - s) / 0.55, 0, 1);
  return x * x * (3 - 2 * x);
};

/** Bucle de paso fijo, 30 veces más lento. */
function fixedStep(canvas: HTMLCanvasElement, get: () => { fps: number; step: number }) {
  let vt = 0, nextFrame = 0, lastFrame = 0, acc = 0;
  let frames: { t: number; n: number; acc: number }[] = [];
  let key = "";
  return sketch(canvas, ({ g, w, h, dt }) => {
    const { fps, step } = get();
    if (key !== fps + "|" + step) { key = fps + "|" + step; frames = []; vt = nextFrame = lastFrame = acc = 0; const pre = 260; while (nextFrame < pre) run(); vt = nextFrame; }
    function run() {
      const delta = nextFrame - lastFrame; lastFrame = nextFrame;
      acc += delta; let n = 0;
      while (acc >= step - 1e-6 && n < 3) { acc -= step; n++; }
      frames.push({ t: nextFrame, n, acc });
      nextFrame += 1000 / fps;
    }
    vt += (dt * 1000) / 30;
    while (nextFrame <= vt) run();
    frames = frames.filter((f) => vt - f.t < 300);
    const left = 16, right = w - 16, span = w < 560 ? 110 : 200;
    const X = (t: number) => right - 70 - ((vt - t) / span) * (right - left - 70);
    const y1 = h * 0.2, y2 = h * 0.5;
    label(g, "Cuadros de la pantalla", left, y1 - 34, C.cy, 15);
    label(g, "Pasos de simulación", left, y2 + 34, C.or, 15);
    g.fillStyle = C.line; g.fillRect(left, y1 + 10, right - left, 2); g.fillRect(left, y2 + 14, right - left, 2);
    const stepW = (step / span) * (right - left - 70);
    let prev: (typeof frames)[0] | null = null;
    for (const f of frames) {
      const x = X(f.t);
      if (x > left) { g.fillStyle = C.cy; g.fillRect(x - 5, y1 - 10, 10, 20); }
      for (let k = 0; k < f.n; k++) {
        const end = f.t - f.acc - (f.n - 1 - k) * step;
        const x2 = X(end), x1 = x2 - stepW;
        if (x1 > left) {
          g.fillStyle = C.or; g.fillRect(x1 + 2, y2 - 12, stepW - 4, 24);
          g.strokeStyle = C.line; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y1 + 14); g.lineTo(x, (y1 + y2) / 2); g.lineTo((x1 + x2) / 2, (y1 + y2) / 2); g.lineTo((x1 + x2) / 2, y2 - 14); g.stroke();
        }
      }
      prev = f;
    }
    // Acumulador: tiempo que todavía no alcanza para un paso
    const pending = clamp((acc + (vt - lastFrame)) / step, 0, 1);
    const by = h * 0.88, bw = right - left;
    label(g, "Acumulador", left, by - 28, C.cr, 15);
    label(g, prev ? `último cuadro: ${prev.n} ${prev.n === 1 ? "paso" : "pasos"}, alpha ${Math.abs(prev.acc / step).toFixed(2).replace(".", ",")}` : "", right, by - 28, C.ink, 14, "right");
    g.fillStyle = C.bg; g.fillRect(left, by - 10, bw, 20);
    g.fillStyle = C.cr; g.fillRect(left, by - 10, Math.floor((bw * pending) / 10) * 10, 20);
  });
}

/** Orden de las formas: con pack() o al azar. */
function flock(canvas: HTMLCanvasElement, get: () => { packed: boolean }) {
  const N = 1500;
  const from: number[][] = [], to: number[][] = [];
  const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  for (let i = 0; i < N; i++) {
    const col = i % 50, row = Math.floor(i / 50);
    from.push([(col - 24.5) / 25, (row - 14.5) / 25]);
    const r = Math.sqrt((i + 0.5) / N) * 0.72, a = i * 2.39996;
    to.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const order = (pts: number[][]) => Array.from(sortedIndices(Float64Array.from(pts, (p) => p[0] + (rnd() - 0.5) * 0.5)), (i) => pts[i]);
  const A = order(from), B = order(to), R = [...to].sort(() => rnd() - 0.5);
  const seeds = A.map((_, i) => (0.55 * i) / N + 0.45 * rnd());
  return sketch(canvas, ({ g, w, h, t }) => {
    const { packed } = get();
    const target = packed ? B : R;
    const cyc = reduced() ? 0.5 : (t * 0.22) % 2;
    const p = clamp((cyc < 1 ? cyc : 2 - cyc) * 1.5 - 0.25, 0, 1);
    const s = Math.min(w * 0.2, h * 0.48), ax = w * 0.24, bx = w * 0.76, cy = h * 0.5;
    g.lineWidth = 1;
    for (let i = 0; i < N; i += 25) {
      g.strokeStyle = packed ? "rgba(95,224,224,.38)" : "rgba(255,148,82,.38)";
      g.beginPath(); g.moveTo(ax + A[i][0] * s, cy + A[i][1] * s); g.lineTo(bx + target[i][0] * s, cy + target[i][1] * s); g.stroke();
    }
    const k = Math.max(3, s / 26);
    const pal = [C.cy, C.dcy, C.cr, C.or, C.dor];
    for (let i = 0; i < N; i++) {
      const e = transition(seeds[i], p), arc = Math.sin(e * Math.PI) * s * 0.18 * Math.sin(seeds[i] * 40);
      g.fillStyle = pal[Math.floor((i / N) * 5)];
      g.fillRect(ax + A[i][0] * s + (bx + target[i][0] * s - ax - A[i][0] * s) * e - k / 2, cy + A[i][1] * s + (target[i][1] - A[i][1]) * s * e + arc - k / 2, k, k);
    }
  });
}

/** Curvas de transition(seed, progress). */
function stagger(canvas: HTMLCanvasElement, get: () => { p: number }) {
  return sketch(canvas, ({ g, w, h }) => {
    const { p } = get();
    const narrow = w < 560;
    const x0 = 44, y0 = 24, cw = narrow ? w - 60 : w * 0.46, ch = narrow ? h * 0.5 - 40 : h - 74;
    g.strokeStyle = C.line; g.lineWidth = 2; g.strokeRect(x0, y0, cw, ch);
    label(g, "progress", x0 + cw / 2, y0 + ch + 20, C.mute, 14, "center");
    label(g, "0", x0, y0 + ch + 20); label(g, "1", x0 + cw, y0 + ch + 20, C.mute, 14, "right");
    g.save(); g.translate(18, y0 + ch / 2); g.rotate(-Math.PI / 2); label(g, "avance del píxel", 0, 0, C.mute, 14, "center"); g.restore();
    const seeds = [0, 0.25, 0.5, 0.75, 1], pal = [C.cy, C.dcy, C.cr, C.or, C.dor];
    seeds.forEach((s, i) => {
      g.strokeStyle = pal[i]; g.lineWidth = 3; g.beginPath();
      for (let k = 0; k <= 60; k++) { const q = k / 60; g.lineTo(x0 + q * cw, y0 + ch - transition(s, q) * ch); }
      g.stroke();
    });
    g.fillStyle = C.ink; g.fillRect(x0 + p * cw - 1, y0, 2, ch);
    seeds.forEach((s, i) => { g.fillStyle = pal[i]; g.fillRect(x0 + p * cw - 6, y0 + ch - transition(s, p) * ch - 6, 12, 12); });
    const lx = narrow ? x0 : w * 0.58, lw = narrow ? cw : w * 0.38, ly = narrow ? h * 0.56 : y0, lh = narrow ? h * 0.4 : ch;
    const n = narrow ? 14 : 20, rh = lh / n, k = Math.min(rh - 3, 12);
    for (let i = 0; i < n; i++) {
      const s = i / (n - 1), y = ly + (i + 0.5) * rh;
      g.fillStyle = "#262b66"; g.fillRect(lx, y - 1, lw, 2);
      g.fillStyle = pal[Math.round(s * 4)]; g.fillRect(lx + transition(s, p) * (lw - k), y - k / 2, k, k);
    }
    label(g, "seed 0 sale primero, seed 1 al final", lx, narrow ? h - 6 : y0 + ch + 20, C.mute, 14);
  });
}

/** Las fuerzas de gl/shaders/simulate.ts, en JavaScript y con pocos píxeles. */
function forces(canvas: HTMLCanvasElement, get: () => { spring: number; drag: number; pointer: boolean; vectors: boolean; kick: number }) {
  const cols = 38, rows = 20, n = cols * rows;
  const pos = new Float32Array(n * 3), vel = new Float32Array(n * 3);
  let first = true, seenKick = 0, auto = 0;
  let pulses: { x: number; y: number; age: number }[] = [];
  const vp = { x: 0, y: 0, vx: 0, vy: 0 };
  return sketch(canvas, ({ g, w, h, dt, t, mouse }) => {
    const { spring, drag, pointer, vectors, kick } = get();
    const aspect = w / h;
    const T = (i: number) => [(((i % cols) + 0.5) / cols * 2 - 1) * aspect * 0.88, 1 - ((Math.floor(i / cols) + 0.5) / rows) * 2] as const;
    if (first) { for (let i = 0; i < n; i++) { const [x, y] = T(i); pos[i * 3] = x; pos[i * 3 + 1] = y * 0.86; } first = false; }
    if (kick !== seenKick) { seenKick = kick; pulses.push({ x: 0, y: 0, age: 0 }); }
    if (mouse.down) pulses.push({ x: ((mouse.x / w) * 2 - 1) * aspect, y: 1 - (mouse.y / h) * 2, age: 0 });
    let px: number, py: number;
    if (mouse.on) { px = ((mouse.x / w) * 2 - 1) * aspect; py = 1 - (mouse.y / h) * 2; auto = t; }
    else { px = Math.sin(t * 0.9) * aspect * 0.6; py = Math.sin(t * 1.4) * 0.45; }
    if (dt > 0) { vp.vx += (px - vp.x) * 6; vp.vy += (py - vp.y) * 6; vp.vx *= Math.exp(-dt * 10); vp.vy *= Math.exp(-dt * 10); }
    vp.x = px; vp.y = py;
    const cell = (h / rows) * 0.62;
    const damp = Math.exp(-drag * dt);
    for (let i = 0; i < n; i++) {
      const [tx, ty0] = T(i), ty = ty0 * 0.86, a = i * 3;
      let fx = (tx - pos[a]) * spring, fy = (ty - pos[a + 1]) * spring, fz = -pos[a + 2] * spring;
      const persp = CAMERA_DISTANCE / (CAMERA_DISTANCE - pos[a + 2]);
      const sx = pos[a] * persp, sy = pos[a + 1] * persp;
      if (pointer) {
        const dx = sx - px, dy = sy - py, d = Math.hypot(dx, dy) + 1e-4, reach = Math.exp(-d * d * 22);
        fx += (dx / d) * reach * 26 + vp.vx * reach * 20; fy += (dy / d) * reach * 26 + vp.vy * reach * 20; fz += reach * 22;
      }
      for (const q of pulses) {
        const dx = sx - q.x, dy = sy - q.y, d = Math.hypot(dx, dy) + 1e-4;
        const ring = Math.exp(-(((d - q.age * 1.7) * 9) ** 2)) * (1 - q.age / 1.6);
        fx += (dx / d) * ring * 55; fy += (dy / d) * ring * 55; fz += ring * 60;
      }
      vel[a] = (vel[a] + fx * dt) * damp; vel[a + 1] = (vel[a + 1] + fy * dt) * damp; vel[a + 2] = (vel[a + 2] + fz * dt) * damp;
      pos[a] += vel[a] * dt; pos[a + 1] += vel[a + 1] * dt; pos[a + 2] = clamp(pos[a + 2] + vel[a + 2] * dt, -2, 1.6);
      const p2 = CAMERA_DISTANCE / Math.max(0.25, CAMERA_DISTANCE - pos[a + 2]);
      const X = ((pos[a] * p2) / aspect + 1) * 0.5 * w, Y = (1 - pos[a + 1] * p2) * 0.5 * h, k = cell * p2;
      const speed = Math.min(1, Math.hypot(vel[a], vel[a + 1], vel[a + 2]) * 0.22);
      if (vectors) { g.fillStyle = "#3d4594"; g.fillRect(((tx / aspect + 1) * 0.5 * w) - 2, (1 - ty) * 0.5 * h - 2, 4, 4); }
      g.fillStyle = speed > 0.35 ? "#ffedb8" : speed > 0.12 ? C.cr : (i % cols) < cols / 2 ? C.cy : C.or;
      g.fillRect(X - k / 2, Y - k / 2, k, k);
      if (vectors && i % 3 === 0) {
        g.strokeStyle = C.ink; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + vel[a] * 14, Y - vel[a + 1] * 14); g.stroke();
      }
    }
    pulses = pulses.filter((q) => (q.age += dt) <= 1.6);
  });
}

/** Dos buffers que se turnan. */
function pingpong(canvas: HTMLCanvasElement, get: () => { slow: boolean }) {
  let phase = 0;
  const cols = 10, rows = 6, n = cols * rows;
  return sketch(canvas, ({ g, w, h, dt }) => {
    phase += dt * (get().slow ? 0.16 : 0.5);
    const turn = Math.floor(phase) % 2, k = phase % 1;
    const narrow = w < 560;
    const cell = Math.min(narrow ? w / 34 : w / 36, (h - 110) / rows / 1.1), bw = cell * cols, bh = cell * rows;
    const y = (h - bh) / 2 + 4, xs = [narrow ? 14 : w * 0.08, w - bw - (narrow ? 14 : w * 0.08)];
    const done = Math.floor(clamp(k / 0.82, 0, 1) * n);
    [0, 1].forEach((b) => {
      const reading = b === turn;
      label(g, `Buffer ${b ? "B" : "A"}`, xs[b] + bw / 2, y - 40, C.ink, 17, "center", 600);
      label(g, reading ? "se lee" : "se escribe", xs[b] + bw / 2, y - 18, reading ? C.cy : C.or, 14, "center");
      for (let i = 0; i < n; i++) {
        const cx = xs[b] + (i % cols) * cell, cy2 = y + Math.floor(i / cols) * cell;
        const fresh = !reading && i < done;
        g.fillStyle = reading ? (i < done ? C.dcy : C.cy) : fresh ? C.or : "#262b66";
        g.fillRect(cx + 1, cy2 + 1, cell - 2, cell - 2);
      }
    });
    const from = turn, mx0 = turn ? xs[1] : xs[0] + bw, mx1 = turn ? xs[0] + bw : xs[1];
    const cw = narrow ? 104 : 170, cxm = w / 2;
    g.fillStyle = "#262b66"; g.fillRect(cxm - cw / 2, h / 2 - 34, cw, 68);
    label(g, "vertex shader", cxm, h / 2 - 11, C.ink, narrow ? 13 : 16, "center", 600);
    label(g, "un paso", cxm, h / 2 + 12, C.mute, 14, "center");
    if (k < 0.86) for (let i = 0; i < 9; i++) {
      const q = ((k * 3 + i / 9) % 1), x = mx0 + (mx1 - mx0) * q;
      if (Math.abs(x - cxm) < cw / 2 + 5) continue;
      g.fillStyle = q < 0.5 ? C.cy : C.or;
      g.fillRect(x - 4, h / 2 - 4 + Math.sin(i * 9 + from) * 16, 8, 8);
    }
    label(g, k > 0.84 ? "Se intercambian los papeles" : "", w / 2, h - 16, C.cr, 15, "center");
  });
}

/** Corte de un sólido: qué vóxeles se generan. */
function surface(canvas: HTMLCanvasElement, get: () => { all: boolean }) {
  const solid = (x: number, y: number) => {
    const r = Math.hypot(x, y); return r < 0.86 && !(r < 0.34);
  };
  return sketch(canvas, ({ g, w, h, t }) => {
    const { all } = get();
    const res = 25, s = Math.min(w, h) * 0.92 / res, ox = (w - s * res) / 2, oy = (h - s * res) / 2;
    const f = (i: number, j: number) => solid(((i + 0.5) / res) * 2 - 1, ((j + 0.5) / res) * 2 - 1);
    for (let i = 0; i < res; i++) for (let j = 0; j < res; j++) {
      if (!f(i, j)) continue;
      const edge = !f(i - 1, j) || !f(i + 1, j) || !f(i, j - 1) || !f(i, j + 1);
      if (edge) { g.fillStyle = (i + j) % 2 ? C.cy : C.dcy; g.fillRect(ox + i * s + 1, oy + j * s + 1, s - 2, s - 2); }
      else if (all) { g.fillStyle = (i + j) % 2 ? C.or : C.dor; g.fillRect(ox + i * s + 1, oy + j * s + 1, s - 2, s - 2); }
      else { g.fillStyle = "#262b66"; g.fillRect(ox + i * s + s / 2 - 2, oy + j * s + s / 2 - 2, 4, 4); }
    }
  });
}

export const sketches = { fixedStep, flock, stagger, forces, pingpong, surface };
export { createPixelPreset, QualityController, reduced };

/** Formas a partir de un archivo del usuario. */
export const fileShape = (file: File): Promise<Shape> =>
  new Promise((ok, no) => {
    const r = new FileReader();
    r.onload = () => ok(imageShape({ src: String(r.result), scale: 0.8, rest: (b) => b.fillWithStars(P.STARS) }));
    r.onerror = no;
    r.readAsDataURL(file);
  });

const RULES: [RegExp, string][] = [
  [/^(\/\/|# ).*/, "#b9bfe6"], [/^(["'`])(?:\\.|(?!\1).)*\1/, "#a5e39a"],
  [/^(import|from|const|let|export|function|return|new|if|for|while|true|false|null|default)\b/, "#ff9452"],
  [/^<\/?[A-Za-z][\w.]*|^\/?>/, "#5fe0e0"], [/^\d[\d._]*/, "#ffe0a3"], [/^[A-Za-z_$][\w$]*(?=\()/, "#5fe0e0"],
  [/^[A-Za-z_$][\w$]*/, "#fff6e6"], [/^\s+/, "#fff6e6"]
];
/** Código -> líneas de { t, c }, para pintarlo en el HTML. */
export const paint = (code: string) => code.split("\n").map((line, n) => {
  const tokens: { t: string; c: string }[] = [];
  let rest = line;
  while (rest) {
    let hit = rest[0], color = "#b9bfe6";
    for (const [re, c] of RULES) { const m = re.exec(rest); if (m && m[0]) { hit = m[0]; color = c; break; } }
    const lastT = tokens[tokens.length - 1];
    if (lastT && lastT.c === color) lastT.t += hit; else tokens.push({ t: hit, c: color });
    rest = rest.slice(hit.length);
  }
  return { n: n + 1, tokens: tokens.length ? tokens : [{ t: " ", c: "#fff6e6" }] };
});
export async function copy(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* sigue */ }
  const el = document.createElement("textarea");
  el.value = text; el.style.cssText = "position:fixed;opacity:0"; document.body.append(el); el.select();
  let ok = false; try { ok = document.execCommand("copy"); } catch { /* nada */ }
  el.remove(); return ok;
}

/** Motor pelado con una entidad propia: lo que muestra PixelCanvas. */
export function mountEntity(canvas: HTMLCanvasElement, background = "#1b1e52") {
  class Rebote extends Entity {
    items = Array.from({ length: 26 }, (_, i) => ({ x: 30 + ((i * 83) % 300), y: 20 + ((i * 47) % 160), vx: (i % 2 ? 1 : -1) * (0.03 + (i % 5) * 0.012), vy: (i % 3 ? 1 : -1) * (0.03 + (i % 4) * 0.014), s: 10 + (i % 4) * 6, c: ["#5fe0e0", "#ff9452", "#ffe0a3", "#2f97b5"][i % 4] }));
    update(dt: number) {
      const { width, height } = engine.getSize();
      if (reduced()) return;
      for (const p of this.items) {
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < 0 || p.x > width - p.s) { p.vx = Math.abs(p.vx) * (p.x < 0 ? 1 : -1); p.x = clamp(p.x, 0, width - p.s); }
        if (p.y < 0 || p.y > height - p.s) { p.vy = Math.abs(p.vy) * (p.y < 0 ? 1 : -1); p.y = clamp(p.y, 0, height - p.s); }
      }
    }
    render(r: IRenderer) {
      const g = r.getContext();
      for (const p of this.items) { g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s); }
    }
  }
  const engine = new Engine({ canvas, width: canvas.clientWidth || 300, height: canvas.clientHeight || 200, clearColor: background, devicePixelRatio: Math.min(2, devicePixelRatio || 1) });
  const fit = () => { engine.resize(canvas.clientWidth || 300, canvas.clientHeight || 200); canvas.style.width = canvas.style.height = "100%"; };
  fit();
  engine.addEntity(new Rebote());
  const ro = new ResizeObserver(fit); ro.observe(canvas);
  const io = new IntersectionObserver((e) => (e[e.length - 1].isIntersecting ? engine.start() : engine.stop())); io.observe(canvas);
  return { destroy() { ro.disconnect(); io.disconnect(); engine.destroy(); } };
}

/** Ajustes de demo de cada efecto, en el orden en que los aplica la librería. */
const COLORS = ["#5fe0e0", "#2f97b5", "#ff9452", "#ffe0a3"];
const tex = (strength = 0.75): PixelGridConfig["organicNoise"] => ({ enabled: true, falloff: "none", pattern: "perlin", strength });
const plain = { colors: COLORS, gap: 10, expandEase: 0.12, breathSpeed: 1 };
const off = { hover: false, ripple: false };
export const fxDemos: Record<string, { config: Partial<PixelGridConfig>; influences: PixelGridInfluenceOptions; auto: Auto; fx: Record<string, unknown> & { enabled: boolean } }> = {
  dissolve: { fx: { enabled: true, amount: 0.5 }, auto: "none", influences: off, config: { organicNoise: tex() } },
  scanLineReveal: { fx: { enabled: true, speed: 110 }, auto: "none", influences: off, config: { organicNoise: tex(0.3) } },
  shockwaveBurst: { fx: { enabled: true, strength: 1.4, thickness: 46, scope: "all" }, auto: "tap", influences: off, config: { organicNoise: tex(0.45) } },
  paletteCycle: { fx: { enabled: true, speed: 0.9 }, auto: "none", influences: off, config: { organicNoise: tex() } },
  waveWobble: { fx: { enabled: true, amplitude: 11, frequency: 0.035, speed: 1.6 }, auto: "none", influences: off, config: { organicNoise: tex() } },
  magneticTrail: { fx: { enabled: true, radius: 80, strength: 2.2 }, auto: "orbit", influences: off, config: { organicNoise: tex(0.6) } },
  chromaticBreathing: { fx: { enabled: true, speed: 2.2 }, auto: "none", influences: off, config: { organicNoise: tex() } },
  glitchRgbSplit: { fx: { enabled: true, radius: 95, jitterAmount: 13, durationMs: 700 }, auto: "tap", influences: off, config: { organicNoise: tex() } },
  gravityFallApart: { fx: { enabled: true, fallDurationMs: 900 }, auto: "orbit", influences: { hover: true, ripple: false }, config: { hoverEffects: { radius: 90 } } },
  constellationConnect: { fx: { enabled: true, radius: 120, strength: 2 }, auto: "orbit", influences: off, config: { organicNoise: tex(0.45) } },
  cursorSpotlight: { fx: { enabled: true, radius: 60, falloff: 90 }, auto: "orbit", influences: off, config: { organicNoise: tex() } }
};
export const mountFx = (canvas: HTMLCanvasElement, name: string, background = "#1b1e52") => {
  const d = fxDemos[name];
  return mountGrid(canvas, { background, auto: d.auto, influences: d.influences, config: { ...plain, ...d.config, effects: { [name]: d.fx } } });
};
