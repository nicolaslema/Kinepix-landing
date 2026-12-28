/** Copia al portapapeles y devuelve si pudo. */
export async function copiar(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* sigue */ }
  const el = document.createElement("textarea");
  el.value = text; el.style.cssText = "position:fixed;opacity:0"; document.body.append(el); el.select();
  let ok = false; try { ok = document.execCommand("copy"); } catch { /* nada */ }
  el.remove(); return ok;
}

