import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

export default defineConfig({
  // Las pruebas no necesitan el enrutador
  plugins: process.env.VITEST ? [] : [reactRouter()]
});
