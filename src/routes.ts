import { route, type RouteConfig } from "@react-router/dev/routes";
import { IDIOMAS, SEGMENTOS } from "./idiomas/rutas";

export default [
  ...IDIOMAS.flatMap((i) => [
    route(SEGMENTOS[i].inicio, "paginas/inicio/pagina.tsx", { id: `inicio-${i}` }),
    route(SEGMENTOS[i].playground, "paginas/playground/pagina.tsx", { id: `playground-${i}` }),
    route(SEGMENTOS[i].componentes, "paginas/componentes/pagina.tsx", { id: `componentes-${i}` }),
    route(`${SEGMENTOS[i].wiki}/:capitulo?`, "paginas/wiki/pagina.tsx", { id: `wiki-${i}` }),
    route(SEGMENTOS[i].sistema, "paginas/sistema/pagina.tsx", { id: `sistema-${i}` })
  ]),
  route("*", "paginas/noExiste.tsx")
] satisfies RouteConfig;
