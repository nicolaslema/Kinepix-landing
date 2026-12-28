// No usa el motor: el código resaltado también va en el HTML generado.
export interface Linea { n: number; tokens: { t: string; c: string }[] }

const RULES: [RegExp, string][] = [
  [/^(\/\/|# ).*/, "#b9bfe6"], [/^(["'`])(?:\\.|(?!\1).)*\1/, "#a5e39a"],
  [/^(import|from|const|let|export|function|return|new|if|for|while|true|false|null|default)\b/, "#ff9452"],
  [/^<\/?[A-Za-z][\w.]*|^\/?>/, "#5fe0e0"], [/^\d[\d._]*/, "#ffe0a3"], [/^[A-Za-z_$][\w$]*(?=\()/, "#5fe0e0"],
  [/^[A-Za-z_$][\w$]*/, "#fff6e6"], [/^\s+/, "#fff6e6"]
];
/** Código -> líneas de { t, c }, para pintarlo en el HTML. */
export const pintar = (code: string): Linea[] => code.split("\n").map((line, n) => {
  const tokens: { t: string; c: string }[] = [];
  let rest = line;
  while (rest) {
    let hit = rest[0], color = "#b9bfe6";
    for (const [re, c] of RULES) { const m = re.exec(rest); if (m && m[0]) { hit = m[0]; color = c; break; } }
    const lastT = tokens[tokens.length - 1];
    if (lastT && lastT.c === color) lastT.t += hit; else tokens.push({ t: hit, c: color });
    rest = rest.slice(hit.length);
  }
  return { n: n + 1, tokens: tokens.length ? tokens : [{ t: " ", c: "#fff6e6" }] };
});
