import { StrictMode, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "./estilos/fuentes.css";
import "./estilos/tokens.css";
import "./estilos/base.css";
import { fontReady, mountField, scenes } from "./kinepix/demos";

// Prueba de arranque: si se ve el planeta, el motor y las tipografías están bien conectados.
// Reemplazar por el enrutador y las cinco páginas.
function Prueba() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let vivo = true;
    let campo: ReturnType<typeof mountField> = null;
    void fontReady().then(() => {
      if (vivo && canvas.current) campo = mountField(canvas.current, { shapes: [scenes.planeta()] });
    });
    return () => {
      vivo = false;
      campo?.destroy();
    };
  }, []);
  return (
    <main>
      <h1 className="titulo">Kinepix</h1>
      <canvas ref={canvas} style={{ width: "100%", height: 480, display: "block" }} />
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><Prueba /></StrictMode>);
