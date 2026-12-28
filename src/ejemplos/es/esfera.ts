import { voxelShape } from "@kinepix/gpu";

const esferaHueca = voxelShape({
  sample(x, y, z) {
    const r = Math.hypot(x, y, z);
    if (r > 0.86 || r < 0.34) return null; // vacío
    return [95, 224, 224];
  }
});
