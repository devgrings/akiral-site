import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { brandFontVars } from "../fonts";
import { config } from "@/content/config";
import "../styles/tokens.css";
import "../globals.css";

/** Metadados e viewport comuns aos dois layouts raiz (PT e EN). */
export const rootMetadata: Metadata = {
  metadataBase: new URL(config.url),
  title: { default: "Akiral — Engenharia digital aplicada", template: "%s" },
  applicationName: config.name,
  formatDetection: { telephone: false },
};

export const rootViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F4" },
    { media: "(prefers-color-scheme: dark)", color: "#111418" },
  ],
};

/**
 * Documento HTML raiz. Existem dois layouts raiz — app/(pt) e app/(en) —
 * para que <html lang> seja correto em cada idioma (WCAG 3.1.1).
 */
export function RootDocument({ lang, children }: { lang: "pt-BR" | "en"; children: ReactNode }) {
  return (
    <html lang={lang} className={brandFontVars}>
      <body>{children}</body>
    </html>
  );
}
