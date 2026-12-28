// Mide los paquetes instalados como lo hace la librería: módulo ESM, gzip nivel 9, sin minificar y sin dependencias.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const raiz = new URL("../", import.meta.url);
const leer = (r) => readFileSync(new URL(`node_modules/${r}`, raiz));
const PAQUETES = ["kinepix", "@kinepix/core", "@kinepix/effects", "@kinepix/react", "@kinepix/gpu"];
const pesos = Object.fromEntries(PAQUETES.map((p) => [p, Math.round(gzipSync(leer(`${p}/dist/index.mjs`), { level: 9 }).length / 100) / 10]));
const { version } = JSON.parse(leer("kinepix/package.json"));
mkdirSync(new URL("src/generado/", raiz), { recursive: true });
writeFileSync(new URL("src/generado/pesos.json", raiz), JSON.stringify({ version, pesos }, null, 2) + "\n");
console.log(version, pesos);
