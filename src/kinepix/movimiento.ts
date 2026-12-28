/** Si la persona pidió menos movimiento. Sólo en el navegador. */
export const pideQuietud = (): boolean => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
