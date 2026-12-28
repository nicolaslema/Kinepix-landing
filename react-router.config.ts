import type { Config } from "@react-router/dev/config";
import { todasLasRutas } from "./src/idiomas/rutas";

export default {
  appDirectory: "src",
  ssr: false,
  prerender: todasLasRutas()
} satisfies Config;
