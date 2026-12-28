import { Fragment } from "react";

/** Texto con `código`, **fuerte** y _énfasis_. */
export function Rico({ children }: { children: string }) {
  return children.split(/(`[^`]+`|\*\*[^*]+\*\*|_[^_]+_)/).map((parte, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{parte}</Fragment>;
    if (parte.startsWith("`")) return <code key={i}>{parte.slice(1, -1)}</code>;
    if (parte.startsWith("**")) return <strong key={i}>{parte.slice(2, -2)}</strong>;
    return <em key={i}>{parte.slice(1, -1)}</em>;
  });
}
