import { imageShape } from "@kinepix/gpu";

const mate = imageShape({
  src: "/mate.webp",
  scale: 0.72,
  alphaThreshold: 0.5
});

// If the image is on another domain,
// that server has to allow CORS.
