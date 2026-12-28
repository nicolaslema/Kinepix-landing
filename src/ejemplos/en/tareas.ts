import type { Engine } from "@kinepix/core";
declare const engine: Engine;
// @mostrar
const scheduler = engine.getScheduler();

scheduler.add("read-control", (step) => {
  // step: fixed length, in milliseconds
}, { phase: "preUpdate", priority: 0 });

scheduler.add("meter", (frame, alpha) => {
  // runs once per frame, on top of everything
}, { phase: "postRender", priority: 10 });

engine.getTime().timeScale = 0.5; // slow motion
