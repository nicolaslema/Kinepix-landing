import { shapeFromFunction } from "@kinepix/gpu";

const espiral = shapeFromFunction(
  (builder, { count, random }) => {
    for (let i = 0; i < count; i++) {
      const r = random() * 1.3;
      const a = r * 5 + random() * 0.4;
      builder.add(
        Math.cos(a) * r, 0, Math.sin(a) * r,
        0.01, [255, 224, 163]
      );
    }
  },
  { spin: 0.18, pitch: 0.62 }
);
