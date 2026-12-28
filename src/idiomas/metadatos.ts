import type { MetaDescriptor } from "react-router";
import { comun } from "./comun";
import { IDIOMAS, lugarDe, ruta } from "./rutas";
import { wiki } from "./wiki";

const SITIO: string = (import.meta.env.VITE_SITE_URL ?? "").replace(/\/+$/, "");

/** Título, descripción y enlaces entre idiomas de cada página. Sin VITE_SITE_URL no hay direcciones absolutas. */
export function metadatos({ location }: { location: { pathname: string } }): MetaDescriptor[] {
  const lugar = lugarDe(location.pathname);
  if (!lugar) return [{ title: "Kinepix" }];
  const { idioma, pagina, capitulo = "elegir" } = lugar;
  const { titulo, descripcion } = pagina === "wiki"
    ? { titulo: `${comun[idioma].capitulos[capitulo]}, Kinepix`, descripcion: wiki[idioma].capitulos[capitulo].bajada }
    : comun[idioma].meta[pagina];
  const url = (i: typeof idioma) => SITIO + ruta(i, pagina, capitulo);
  return [
    { title: titulo },
    { name: "description", content: descripcion },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Kinepix" },
    { property: "og:title", content: titulo },
    { property: "og:description", content: descripcion },
    { property: "og:locale", content: idioma === "es" ? "es_AR" : "en_US" },
    { name: "twitter:card", content: "summary_large_image" },
    ...(SITIO
      ? [
          { property: "og:url", content: url(idioma) },
          { property: "og:image", content: `${SITIO}/compartir.png` },
          { tagName: "link" as const, rel: "canonical", href: url(idioma) },
          ...IDIOMAS.map((i) => ({ tagName: "link" as const, rel: "alternate", hrefLang: i, href: url(i) })),
          { tagName: "link" as const, rel: "alternate", hrefLang: "x-default", href: url("en") }
        ]
      : [])
  ];
}
