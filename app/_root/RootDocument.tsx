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
    { media: "(prefers-color-scheme: light)", color: "#0A0B0D" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0B0D" },
  ],
};

/**
 * Documento HTML raiz. Existem dois layouts raiz — app/(pt) e app/(en) —
 * para que <html lang> seja correto em cada idioma (WCAG 3.1.1).
 */
export function RootDocument({ lang, children }: { lang: "pt-BR" | "en"; children: ReactNode }) {
  return (
    <html lang={lang} className={brandFontVars} suppressHydrationWarning>
      <head>
        {/* Aplica o tema antes da primeira pintura (sem piscar). */}
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

const themeBoot = `(function(){try{var d=document.documentElement,t=localStorage.getItem('ak-theme');if(t!=='dark'&&t!=='light'){t='dark'}d.dataset.theme=t;d.classList.add('ak-js');if(/[?&]fontes\\b/.test(location.search))localStorage.setItem('ak-font-lab','1');var f=localStorage.getItem('ak-font-lab-roles');if(localStorage.getItem('ak-font-lab')==='1'&&f){var r=JSON.parse(f);for(var k in r){d.style.setProperty('--ak-font-'+k,r[k])}}}catch(e){}})();`;
