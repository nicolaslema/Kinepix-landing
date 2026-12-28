export const EFECTOS = [
  "dissolve", "scanLineReveal", "shockwaveBurst", "paletteCycle", "waveWobble", "magneticTrail",
  "chromaticBreathing", "glitchRgbSplit", "gravityFallApart", "constellationConnect", "cursorSpotlight"
] as const;
export type Efecto = (typeof EFECTOS)[number];
export type Calidad = "low" | "medium" | "high";
export const MODOS = ["morph", "fade", "dissolve", "travel"] as const;
export const INFLUENCIAS = ["hover", "ripple", "organic", "iman"] as const;

export interface Estado {
  viaja: boolean; varios: boolean;
  fps: number; calidad: Calidad;
  fase: number; faseAuto: boolean;
  inf: Record<(typeof INFLUENCIAS)[number], boolean>;
  modo: (typeof MODOS)[number]; dur: number; tlPlay: boolean;
  fx: Partial<Record<Efecto, boolean>>;
  todos: boolean; packed: boolean; p: number;
  spring: number; drag: number; vectors: boolean; kick: number;
  slow: boolean;
  qFps: number; causa: "placa" | "otra";
  reducido: boolean; forma: number;
}

export const INICIAL: Estado = {
  viaja: false, varios: true,
  fps: 60, calidad: "medium",
  fase: 0, faseAuto: true,
  inf: { hover: true, ripple: true, organic: true, iman: false },
  modo: "morph", dur: 1200, tlPlay: true,
  fx: { waveWobble: true, cursorSpotlight: true },
  todos: false, packed: true, p: 0.5,
  spring: 70, drag: 9.5, vectors: true, kick: 0,
  slow: true,
  qFps: 24, causa: "placa",
  reducido: false, forma: 0
};
