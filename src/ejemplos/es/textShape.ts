import { textShape } from "@kinepix/gpu";

const titulo = textShape({
  lines: ["KINEPIX"],
  fontFamily: '"Pixelify Sans", sans-serif',
  depth: 0.07,
  colors: {
    edge: [255, 246, 230],
    top: [95, 224, 224],
    bottom: [47, 151, 181],
    side: [255, 148, 82],
    sideFar: [217, 98, 63]
  }
});
