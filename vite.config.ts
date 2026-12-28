import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

// En Vercel, la dirección del sitio es el dominio de producción del proyecto, salvo que se defina otra
const { VERCEL_PROJECT_PRODUCTION_URL: dominio } = process.env;
if (!process.env.VITE_SITE_URL && dominio) process.env.VITE_SITE_URL = `https://${dominio}`;

export default defineConfig({
  // Las pruebas no necesitan el enrutador
  plugins: process.env.VITEST ? [] : [reactRouter()]
});
