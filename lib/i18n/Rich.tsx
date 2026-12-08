import type { ReactNode } from "react";

// Renderer del "rich text" leggero dei dizionari:
//   **testo** → evidenziato (avorio pieno, semibold)
//   *testo*   → enfasi (corsivo)
//   `testo`   → monospace (valori, formule)
// Mantiene i dizionari come semplici stringhe traducibili.

const TOKEN = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;

export function Rich({ text }: { text: string }): ReactNode {
  const parts = text.split(TOKEN);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="text-ivory-50 font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <span key={i} className="text-ivory-50/80 font-mono">
          {part.slice(1, -1)}
        </span>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

/** Interpolazione dei segnaposto: fmt("Gioca a {title}", { title }) */
export function fmt(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (m, key: string) =>
    key in vars ? String(vars[key]) : m,
  );
}
