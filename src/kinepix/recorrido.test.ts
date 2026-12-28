import { expect, it } from "vitest";
import { recorrido } from "./recorrido";

it("va y vuelve por las cuatro formas de la portada", () => {
  const p = (s: number) => recorrido(s, 4, 1.4);
  expect([0, 1.4, 4, 8, 12, 13, 16, 24].map(p)).toEqual([0, 0, 1, 2, 3, 3, 2, 0]);
  expect(p(2.7)).toBeCloseTo(0.5);
});
it("con una sola forma no se mueve", () => expect(recorrido(5, 1, 1.4)).toBe(0));
