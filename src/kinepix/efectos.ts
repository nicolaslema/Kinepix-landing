// Sin el motor: el playground también lo usa para escribir el código al generar la página.
import type { PixelGridConfig, PixelGridInfluenceOptions } from "@kinepix/effects";

export type Auto = "none" | "orbit" | "tap" | "sweep";

/** Los once efectos, en el orden en que los aplica la librería. */
export const EFECTOS = [
  "dissolve", "scanLineReveal", "shockwaveBurst", "paletteCycle", "waveWobble", "magneticTrail",
  "chromaticBreathing", "glitchRgbSplit", "gravityFallApart", "constellationConnect", "cursorSpotlight"
] as const;
export type Efecto = (typeof EFECTOS)[number];

/** Ajustes de demo de cada efecto, en el orden en que los aplica la librería. */
const COLORS = ["#5fe0e0", "#2f97b5", "#ff9452", "#ffe0a3"];
const tex = (strength = 0.75): PixelGridConfig["organicNoise"] => ({ enabled: true, falloff: "none", pattern: "perlin", strength });
export const plain = { colors: COLORS, gap: 10, expandEase: 0.12, breathSpeed: 1 };
const off = { hover: false, ripple: false };
export const fxDemos: Record<Efecto, { config: Partial<PixelGridConfig>; influences: PixelGridInfluenceOptions; auto: Auto; fx: { enabled: boolean } & Record<string, unknown> }> = {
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
