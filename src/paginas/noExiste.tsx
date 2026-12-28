import { ruta } from "../idiomas/rutas";
import { useIdioma } from "../idiomas/useIdioma";
import { Enlace, Marco, estilos } from "../piezas";

export { metadatos as meta } from "../idiomas/metadatos";

export default function NoExiste() {
  const { idioma, t } = useIdioma();
  return (
    <Marco>
      <main className="contenedor" style={{ paddingBlock: "40px 88px", display: "flex", flexDirection: "column", gap: 28, alignItems: "flex-start" }}>
        <h1 className={estilos.titulo}>{t.noExiste.titulo}</h1>
        <Enlace to={ruta(idioma, "inicio")}>{t.noExiste.volver}</Enlace>
      </main>
    </Marco>
  );
}
