// Vercel y otros hostings sirven 404.html, con estado 404, en las direcciones que no existen
import { copyFileSync } from "node:fs";

const cliente = new URL("../build/client/", import.meta.url);
copyFileSync(new URL("__spa-fallback.html", cliente), new URL("404.html", cliente));
