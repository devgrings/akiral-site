import type { Metadata, Viewport } from "next";
import { brandFontVars } from "./fonts";
import { config } from "@/content/config";
import "./styles/tokens.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(config.url),
  title: { default: "Akiral — Engenharia digital aplicada", template: "%s" },
  applicationName: config.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F4" },
    { media: "(prefers-color-scheme: dark)", color: "#111418" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={brandFontVars}>
      <body>{children}</body>
    </html>
  );
}
