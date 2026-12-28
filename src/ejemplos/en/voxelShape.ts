import { voxelShape } from "@kinepix/gpu";

const cube = voxelShape({
  sample(x, y, z) {
    const side = Math.max(
      Math.abs(x), Math.abs(y), Math.abs(z)
    );
    return side < 0.5 ? [255, 148, 82] : null;
  },
  motion: { tilt: [0.6, 0.25], spin: 0.45, pitch: 0.28 }
});
