import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";

/**
 * Fontes da marca (Marco 4 · I6).
 * Substitutas gratuitas até a compra das licenças:
 *   sans  → ABC Diatype       (hoje: Geist)
 *   serif → GT Super Italic   (hoje: Source Serif 4 Italic)
 *   mono  → ABC Diatype Mono  (hoje: Geist Mono)
 * Ao licenciar, trocar por next/font/local mantendo as mesmas variáveis.
 */
export const akSans = Geist({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-ak-sans", display: "swap" });
export const akMono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-ak-mono", display: "swap" });
export const akSerif = Source_Serif_4({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-ak-serif", display: "swap" });

export const brandFontVars = `${akSans.variable} ${akMono.variable} ${akSerif.variable}`;
