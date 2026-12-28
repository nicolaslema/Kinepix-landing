import { voxelShape } from "@kinepix/gpu";

const cubo = voxelShape({
  sample(x, y, z) {
    const lado = Math.max(
      Math.abs(x), Math.abs(y), Math.abs(z)
    );
    return lado < 0.5 ? [255, 148, 82] : null;
  },
  motion: { tilt: [0.6, 0.25], spin: 0.45, pitch: 0.28 }
});
