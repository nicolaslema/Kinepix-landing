declare const canvas: HTMLCanvasElement;
// @mostrar
import { createPixelField, imageShape, voxelShape } from "@kinepix/gpu";

const foto = imageShape({ src: "/foto.webp" });
const bola = voxelShape({
  sample: (x, y, z) =>
    Math.hypot(x, y, z) < 0.8 ? [255, 148, 82] : null
});

const field = createPixelField({
  canvas,
  shapes: [foto, bola],
  background: "#15183f"
});
field.start();
field.setProgress(1);
