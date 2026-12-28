import { fieldShape } from "@kinepix/gpu";

const mar = fieldShape({
  motion: { waves: true },
  sample: ({ u, v, du }, { aspect }) => ({
    x: (u * 2 - 1) * aspect * 1.5,
    y: -0.4,
    z: 1 - v * 4,
    size: du * aspect * 2,
    color: [47, 151, 181]
  })
});
