import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const repo = (path: string) => fileURLToPath(new URL(`../${path}`, import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ["react", "react-dom"],
    // "@kinepix/gpu/react" va antes que "@kinepix/gpu": gana el primero que coincide
    alias: {
      "@kinepix/core": repo("packages/core/src/index.ts"),
      "@kinepix/effects": repo("packages/effects/src/index.ts"),
      "@kinepix/gpu/react": repo("packages/gpu/src/react/index.ts"),
      "@kinepix/gpu": repo("packages/gpu/src/index.ts"),
      "@kinepix/react": repo("packages/react/src/index.ts")
    }
  },
  server: { fs: { allow: [repo(".")] } }
});
