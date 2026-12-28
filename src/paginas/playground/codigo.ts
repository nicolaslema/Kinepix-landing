import type { PixelGridOptions } from "kinepix";
import type { playground } from "../../idiomas/es/playground";
import { FONDO, type EstadoCampo, type Forma } from "./opciones";

export type Lenguaje = "React" | "js";
type Textos = (typeof playground)["codigo"];

/** Un valor como se escribiría a mano: en una línea si entra, y si no con un dato por línea. */
export function escribir(v: unknown, sangria = "", ancho = 76): string {
  if (typeof v === "string") return v.includes('"') && !/['\\\n]/.test(v) ? `'${v}'` : JSON.stringify(v);
  if (Array.isArray(v)) return `[${v.map((x) => escribir(x, sangria)).join(", ")}]`;
  if (!v || typeof v !== "object") return JSON.stringify(v);
  const datos = Object.entries(v);
  const corto = `{ ${datos.map(([k, x]) => `${k}: ${escribir(x, "", Infinity)}`).join(", ")} }`;
  if (corto.length < ancho) return corto;
  const p = `${sangria}  `;
  return `{\n${datos.map(([k, x]) => `${p}${k}: ${escribir(x, p, ancho)}`).join(",\n")}\n${sangria}}`;
}

export function codigoGrilla(opciones: PixelGridOptions, lenguaje: Lenguaje, t: Textos): string {
  if (lenguaje === "js") {
    return `import { createPixelGrid } from "kinepix";\n\nconst canvas = document.querySelector("canvas")!;\n\ncreatePixelGrid(canvas, ${escribir(opciones, "", 0)});`;
  }
  const props = Object.entries(opciones).map(([k, v]) => `      ${k}=${typeof v === "string" && !/["\\\n]/.test(v) ? `"${v}"` : `{${escribir(v, "      ")}}`}`);
  return `import { PixelGrid } from "@kinepix/react";\n\nexport const ${t.componente.grilla} = () => (\n  <div style={{ height: 600 }}>\n    <PixelGrid\n${props.join("\n")}\n    />\n  </div>\n);`;
}

export function codigoCampo(f: EstadoCampo, progreso: number, lenguaje: Lenguaje, t: Textos): string {
  const { funciones: fn, variables } = t;
  const formas: Record<Forma, string> = {
    paisaje: `shapeFromFunction(${fn.paisaje}, { breathe: true })`,
    texto: `textShape({\n  lines: [${JSON.stringify(f.texto.trim() || "KINEPIX")}],\n  fontFamily: '"Pixelify Sans", sans-serif',\n  colors: {\n    edge: [255, 246, 230], top: [95, 224, 224], bottom: [47, 151, 181],\n    side: [255, 148, 82], sideFar: [217, 98, 63]\n  }\n})`,
    maquina: `voxelShape({ sample: ${fn.maquina} })`,
    mar: `fieldShape({ sample: ${fn.mar}, motion: { waves: true } })`,
    planeta: `voxelShape({ sample: ${fn.planeta} })`,
    galaxia: `shapeFromFunction(${fn.galaxia}, { spin: 0.18, pitch: 0.62 })`,
    imagen: `imageShape({ src: "${t.imagen}" })`
  };
  const usa = [...new Set(f.formas.map((id) => formas[id].split("(")[0]))].sort().join(", ");
  const definiciones = f.formas.map((id) => `const ${variables[id]} = ${formas[id]};`).join("\n");
  const lista = f.formas.map((id) => variables[id]).join(", ");
  if (lenguaje === "React") {
    return `"use client";\nimport { ${usa} } from "@kinepix/gpu";\nimport { PixelField } from "@kinepix/gpu/react";\n\n${definiciones}\n\n// ${t.identidad}\nconst shapes = [${lista}];\n\nexport const ${t.componente.campo} = ({ progress }: { progress: number }) => (\n  <PixelField\n    shapes={shapes}\n    progress={progress}\n    count={${f.count}}\n    background="${FONDO}"\n    fallback={<img src="${t.respaldo}" alt="" />}\n  />\n);`;
  }
  return `import { createPixelField, ${usa} } from "@kinepix/gpu";\n\nconst canvas = document.querySelector("canvas")!;\n\n${definiciones}\n\nconst field = createPixelField({\n  canvas,\n  shapes: [${lista}],\n  count: ${f.count},\n  background: "${FONDO}"\n});\n\nfield.start();\nfield.setProgress(${progreso}); // ${t.rango(f.formas.length - 1)}`;
}
