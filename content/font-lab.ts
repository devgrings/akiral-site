/**
 * Laboratório de fontes (P19): catálogo e papéis tipográficos.
 * Usado pelo painel (components/site/FontLab.tsx) e pela rota que guarda as escolhas (app/api/font-lab).
 */
export const fontRoles = {
  display: "Títulos grandes",
  heading: "Subtítulos",
  sans: "Texto",
  ui: "Botões e menu",
  mono: "Rótulos (mono)",
} as const;
export type FontRole = keyof typeof fontRoles;

type Cat = "sans" | "serif" | "mono";
/** [nome, categoria, eixo pedido ao Google Fonts ("" = só o peso padrão)] */
export const fontCatalog: [string, Cat, string][] = [
  ["Geist", "sans", "local"],
  ["Inter Tight", "sans", "wght@400;500;600;700"],
  ["Manrope", "sans", "wght@400;500;600;700"],
  ["Instrument Sans", "sans", "wght@400;500;600;700"],
  ["Hanken Grotesk", "sans", "wght@400;500;600;700"],
  ["Schibsted Grotesk", "sans", "wght@400;500;600;700"],
  ["Bricolage Grotesque", "sans", "wght@400;500;600;700"],
  ["Onest", "sans", "wght@400;500;600;700"],
  ["Figtree", "sans", "wght@400;500;600;700"],
  ["Familjen Grotesk", "sans", "wght@400;500;600;700"],
  ["Host Grotesk", "sans", "wght@400;500;600;700"],
  ["Archivo", "sans", "wght@400;500;600;700"],
  ["IBM Plex Sans", "sans", "wght@400;500;600;700"],
  ["DM Sans", "sans", "wght@400;500;600;700"],
  ["Plus Jakarta Sans", "sans", "wght@400;500;600;700"],
  ["Space Grotesk", "sans", "wght@400;500;600;700"],
  ["Sora", "sans", "wght@400;500;600;700"],
  ["Outfit", "sans", "wght@400;500;600;700"],
  ["Instrument Serif", "serif", "ital@0;1"],
  ["Fraunces", "serif", "wght@400;500;600;700"],
  ["Newsreader", "serif", "wght@400;500;600;700"],
  ["Source Serif 4", "serif", "wght@400;600;700"],
  ["EB Garamond", "serif", "wght@400;500;600;700"],
  ["Cormorant Garamond", "serif", "wght@400;500;600;700"],
  ["Playfair Display", "serif", "wght@400;500;600;700"],
  ["Bodoni Moda", "serif", "wght@400;500;600;700"],
  ["Libre Caslon Text", "serif", "wght@400;700"],
  ["DM Serif Display", "serif", ""],
  ["Young Serif", "serif", ""],
  ["Gloock", "serif", ""],
  ["Geist Mono", "mono", "local"],
  ["JetBrains Mono", "mono", "wght@400;500;600"],
  ["IBM Plex Mono", "mono", "wght@400;500;600"],
  ["DM Mono", "mono", "wght@400;500"],
  ["Fragment Mono", "mono", ""],
  ["Space Mono", "mono", "wght@400;700"],
  ["Martian Mono", "mono", "wght@400;500;600"],
];

export const fontNames = new Set(fontCatalog.map(([n]) => n));

const fallback: Record<Cat, string> = { sans: "system-ui, sans-serif", serif: "Georgia, serif", mono: "ui-monospace, monospace" };

/** Valor da variável CSS para uma fonte num papel (mantém o marcador "akr-<papel>"). */
export function fontValue(role: FontRole, name: string) {
  const cat = fontCatalog.find(([n]) => n === name)?.[1] ?? "sans";
  return `"${name}", "akr-${role}", ${fallback[cat]}`;
}

export function googleFontsHref(name: string, axis: string) {
  const fam = name.replace(/ /g, "+");
  return `https://fonts.googleapis.com/css2?family=${fam}${axis ? `:${axis}` : ""}&display=swap`;
}
