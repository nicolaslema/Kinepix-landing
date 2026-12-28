// Sirve build/client como un hosting estático: node scripts/servir.mjs [puerto]
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = fileURLToPath(new URL("../build/client", import.meta.url));
const TIPOS = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png",
  ".woff2": "font/woff2", ".woff": "font/woff", ".json": "application/json", ".data": "text/x-script", ".txt": "text/plain; charset=utf-8"
};
const puerto = Number(process.argv[2] ?? 4173);
const esArchivo = (r) => existsSync(r) && statSync(r).isFile();

createServer((pedido, respuesta) => {
  let camino;
  try { camino = normalize(decodeURIComponent(new URL(pedido.url, "http://x").pathname)); } catch { respuesta.writeHead(400).end(); return; }
  const base = join(RAIZ, camino);
  if (base !== RAIZ && !base.startsWith(RAIZ + sep)) { respuesta.writeHead(403).end(); return; }
  const archivo = [base, join(base, "index.html")].find(esArchivo);
  const final = archivo ?? join(RAIZ, "__spa-fallback.html");
  respuesta.writeHead(archivo ? 200 : 404, { "content-type": TIPOS[extname(final)] ?? "application/octet-stream" });
  createReadStream(final).pipe(respuesta);
}).listen(puerto, "127.0.0.1", () => console.log(`http://localhost:${puerto}`));
