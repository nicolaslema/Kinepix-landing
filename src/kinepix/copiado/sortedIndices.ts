// Copiado de github.com/nicolaslema/Kinepix, packages/gpu/src/shapes/pack.ts, commit 1c6544e. Licencia MIT, (c) 2026 Nicolás Lema.
// No está en npm: si cambia en la librería, hay que volver a copiarlo.
/**
 * Indices of `keys` from lowest to highest. Each key is stored as an integer with its index
 * in the lower bits, so a plain numeric sort can be used: it is several times faster than
 * sorting indices with a comparison function, and ties keep their order.
 */
export function sortedIndices(keys: Float64Array): Uint32Array {
  let min = Infinity;
  let max = -Infinity;
  for (const key of keys) {
    if (key < min) min = key;
    if (key > max) max = key;
  }
  const slots = 2 ** Math.ceil(Math.log2(Math.max(2, keys.length)));
  const scale = (2 ** 53 / slots - 1) / (max - min || 1);
  const packed = new Float64Array(keys.length);
  for (let i = 0; i < keys.length; i++) packed[i] = Math.floor((keys[i] - min) * scale) * slots + i;
  packed.sort();
  return Uint32Array.from(packed, (value) => value % slots);
}
