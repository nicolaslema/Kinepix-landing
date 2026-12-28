import { useEffect, useRef, type DependencyList } from "react";
import { montarCuandoEste, type Demo } from "./montar";

export type KX = typeof import("./demos");

/** El motor no se puede cargar al generar las páginas: usa el navegador desde que se importa. */
const cargar = async (): Promise<KX> => {
  const kx = await import("./demos");
  await kx.fontReady();
  return kx;
};

/** Corre `montar` con el motor cargado y destruye lo que devuelva al salir. */
export function useMotor(montar: (kx: KX) => Demo | null | void, deps: DependencyList = []) {
  useEffect(() => montarCuandoEste(cargar, montar), deps);
}

/** Monta una demo en un canvas. */
export function useDemo(montar: (el: HTMLCanvasElement, kx: KX) => Demo | null | void, deps: DependencyList = []) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useMotor((kx) => (canvas.current ? montar(canvas.current, kx) : null), deps);
  return canvas;
}
