import { createPixelGrid } from "kinepix";

const tarjeta = document.querySelector<HTMLElement>("#tarjeta")!;

const grid = createPixelGrid(tarjeta, {
  colors: ["#5fe0e0", "#ff9452", "#ffe0a3"],
  text: "HOLA",
  noise: true
});

grid.ripple();
