import { describe, expect, it, vi } from "vitest";
import { montarCuandoEste } from "./montar";
import { pintar } from "./pintar";

describe("pintar", () => {
  it("conserva el código letra por letra", () => {
    const codigo = 'import { a } from "b";\n\n// nota\nconst x = <A n={1.5} />;';
    expect(pintar(codigo).map((l) => l.tokens.map((k) => k.t).join("")).join("\n")).toBe(codigo.replace("\n\n", "\n \n"));
  });
});

describe("montarCuandoEste", () => {
  it("no monta si se canceló antes de estar listo", async () => {
    const montar = vi.fn();
    const cancelar = montarCuandoEste(async () => 1, montar);
    cancelar();
    await new Promise((r) => setTimeout(r));
    expect(montar).not.toHaveBeenCalled();
  });
  it("destruye una sola vez lo que montó", async () => {
    const destroy = vi.fn();
    const cancelar = montarCuandoEste(async () => 1, () => ({ destroy }));
    await new Promise((r) => setTimeout(r));
    cancelar(); cancelar();
    expect(destroy).toHaveBeenCalledTimes(1);
  });
});
