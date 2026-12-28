import { resolve } from "node:path";
import ts from "typescript";
import { expect, it } from "vitest";
import { playground as en } from "../../idiomas/en/playground";
import { playground as es } from "../../idiomas/es/playground";
import { EFECTOS } from "../../kinepix/efectos";
import { codigoCampo, codigoGrilla, type Lenguaje } from "./codigo";
import { alternar, CAMPO, conImagen, FORMAS, GRILLA, opcionesGrilla, PALETAS, type EstadoCampo, type EstadoGrilla, type Paleta } from "./opciones";

/** Compila todos los ejemplos de una vez y devuelve los errores. */
function compilar(fuentes: Record<string, string>): string[] {
  const raiz = resolve(".").replace(/\\/g, "/");
  const archivos = new Map(Object.entries(fuentes).map(([n, texto]) => [`${raiz}/src/__prueba__/${n}`, texto]));
  const opciones: ts.CompilerOptions = {
    target: ts.ScriptTarget.ES2022, lib: ["lib.es2022.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"], module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX, strict: true, noEmit: true, skipLibCheck: true, types: []
  };
  const base = ts.createCompilerHost(opciones);
  const host: ts.CompilerHost = {
    ...base,
    fileExists: (f) => archivos.has(f) || base.fileExists(f),
    readFile: (f) => archivos.get(f) ?? base.readFile(f),
    getSourceFile: (f, v, ...r) => (archivos.has(f) ? ts.createSourceFile(f, archivos.get(f)!, v) : base.getSourceFile(f, v, ...r))
  };
  const programa = ts.createProgram([...archivos.keys()], opciones, host);
  return ts.getPreEmitDiagnostics(programa).map((d) => `${d.file?.fileName.split("/").pop()}: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`);
}

const LENGUAJES: Lenguaje[] = ["React", "js"];
const ext = (l: Lenguaje) => (l === "React" ? "tsx" : "ts");

it("el código de la grilla compila con cada opción", { timeout: 60_000 }, () => {
  const todos = Object.fromEntries(EFECTOS.map((id) => [id, true]));
  const casos: Partial<EstadoGrilla>[] = [
    {}, { texto: "" }, { texto: "A" }, { texto: `a"b'c\\d{e}` }, { texto: "<b>&amp;" }, { reveal: "typewriter" }, { ondas: false, respira: true }, { fx: {} }, { fx: todos },
    ...(["classic", "reactive", "no"] as const).flatMap((hover) => (["no", "attract", "repel"] as const).map((iman) => ({ hover, iman }))),
    ...(["no", "waves", "perlin", "cells", "turbulence"] as const).map((textura) => ({ textura })),
    ...(Object.keys(PALETAS) as Paleta[]).map((paleta) => ({ paleta }))
  ];
  const fuentes: Record<string, string> = {};
  casos.forEach((c, i) => LENGUAJES.forEach((l) => {
    fuentes[`g${i}${l}.${ext(l)}`] = codigoGrilla(opcionesGrilla({ ...GRILLA, ...c }), l, (i % 2 ? en : es).codigo);
  }));
  expect(compilar(fuentes)).toEqual([]);
});

it("el código del campo compila con cada forma, en los dos idiomas", { timeout: 60_000 }, () => {
  const casos: EstadoCampo[] = [CAMPO, { ...CAMPO, texto: "" }, { ...CAMPO, texto: `"\\` }, ...FORMAS.map((f) => ({ ...CAMPO, formas: [f] })), { ...CAMPO, formas: FORMAS.slice(2) }];
  const fuentes: Record<string, string> = {
    // Las funciones propias que el ejemplo nombra sin definir
    "propias.d.ts": `import type { FillShape, FieldShapeOptions, VoxelShapeOptions } from "@kinepix/gpu";\ndeclare global {\n${[es, en].map(({ codigo: { funciones: f } }) =>
      `const ${f.paisaje}: FillShape, ${f.galaxia}: FillShape, ${f.maquina}: VoxelShapeOptions["sample"], ${f.planeta}: VoxelShapeOptions["sample"], ${f.mar}: FieldShapeOptions["sample"];`).join("\n")}\n}`
  };
  casos.forEach((c, i) => LENGUAJES.forEach((l) => ([["es", es], ["en", en]] as const).forEach(([n, t]) => {
    fuentes[`c${i}${n}${l}.${ext(l)}`] = codigoCampo(c, 0.5, l, t.codigo);
  })));
  expect(compilar(fuentes)).toEqual([]);
});

it("la secuencia siempre tiene entre una y cinco formas", () => {
  expect(alternar(["mar"], "mar")).toEqual(["mar"]);
  expect(alternar(["mar"], "texto")).toEqual(["mar", "texto"]);
  const llena = FORMAS.slice(0, 5);
  expect(alternar(llena, "imagen")).toEqual(llena);
  expect(conImagen(llena)).toEqual([...llena.slice(0, 4), "imagen"]);
  expect(conImagen(["imagen", "mar"])).toEqual(["imagen", "mar"]);
});
