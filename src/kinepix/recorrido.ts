export const suave = (x: number): number => x * x * (3 - 2 * x);

/**
 * Ida y vuelta por `formas` formas, a 4 segundos por tramo. Cada una queda quieta `quieta`
 * segundos y usa el resto para pasar a la siguiente.
 */
export function recorrido(reloj: number, formas: number, quieta: number): number {
  const fin = formas - 1;
  if (fin < 1) return 0;
  const k = reloj % (fin * 8), tramo = Math.floor(k / 4);
  const f = suave(Math.max(0, Math.min(1, ((k % 4) - quieta) / (4 - quieta))));
  return tramo < fin ? tramo + f : 2 * fin - tramo - f;
}
