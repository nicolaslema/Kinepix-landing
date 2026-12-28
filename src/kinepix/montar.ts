export interface Demo { destroy(): void }

/** Prepara algo que tarda y lo monta, salvo que se haya cancelado antes. Devuelve cómo cancelarlo. */
export function montarCuandoEste<T>(preparar: () => Promise<T>, montar: (listo: T) => Demo | null | void): () => void {
  let viva = true;
  let demo: Demo | null | void = null;
  preparar().then(
    (listo) => { if (viva) demo = montar(listo); },
    (error: unknown) => console.error("[demo]", error)
  );
  return () => {
    viva = false;
    demo?.destroy();
    demo = null;
  };
}
