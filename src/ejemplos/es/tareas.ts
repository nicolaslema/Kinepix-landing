import type { Engine } from "@kinepix/core";
declare const engine: Engine;
// @mostrar
const scheduler = engine.getScheduler();

scheduler.add("leer-control", (paso) => {
  // paso: duración fija, en milisegundos
}, { phase: "preUpdate", priority: 0 });

scheduler.add("medidor", (cuadro, alpha) => {
  // corre una vez por cuadro, encima de todo
}, { phase: "postRender", priority: 10 });

engine.getTime().timeScale = 0.5; // cámara lenta
