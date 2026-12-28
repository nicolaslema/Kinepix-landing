import { imageShape } from "@kinepix/gpu";

const mate = imageShape({
  src: "/mate.webp",
  scale: 0.72,
  alphaThreshold: 0.5
});

// Si la imagen está en otro dominio,
// ese servidor tiene que permitir CORS.
