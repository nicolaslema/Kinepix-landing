import { expect, it } from "vitest";
import { equivalente, lugarDe, todasLasRutas } from "./rutas";

it("hay 18 direcciones por idioma, sin repetir", () => {
  expect(new Set(todasLasRutas()).size).toBe(36);
});
it.each([
  ["/wiki/masks", "es", "/es/wiki/mascaras"],
  ["/es/playground?motor=campo", "en", "/playground?engine=field"],
  ["/playground?engine=field", "es", "/es/playground?motor=campo"],
  ["/es/componentes#efectos", "en", "/components#efectos"],
  ["/es/", "en", "/"],
  ["/no-existe", "es", "/es"],
  ["/es/wiki/no-existe", "en", "/wiki/choosing"]
] as const)("%s en %s es %s", (desde, idioma, hasta) => expect(equivalente(desde, idioma)).toBe(hasta));
it("ir y volver da la misma dirección", () => {
  for (const r of todasLasRutas()) {
    const { idioma } = lugarDe(r)!;
    expect(equivalente(equivalente(r, idioma === "es" ? "en" : "es"), idioma)).toBe(r);
  }
});
