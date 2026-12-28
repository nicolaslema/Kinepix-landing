import { createPixelGrid } from "kinepix";

const card = document.querySelector<HTMLElement>("#card")!;

const grid = createPixelGrid(card, {
  colors: ["#5fe0e0", "#ff9452", "#ffe0a3"],
  text: "HELLO",
  noise: true
});

grid.ripple();
