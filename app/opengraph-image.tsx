import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const alt = "Akiral — Transformamos trabalho manual em sistemas.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagem de compartilhamento (WhatsApp, LinkedIn) gerada no build, com o logo original (P20). */
export default function OgImage() {
  const logo = `data:image/png;base64,${readFileSync(join(process.cwd(), "public/brand/akiral-logo-light.png")).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0A0B0D", padding: 72, fontFamily: "sans-serif", color: "#F2F2F2" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={234} height={100} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 80, fontWeight: 700, letterSpacing: -4, lineHeight: 1.02, maxWidth: 1000 }}>Transformamos trabalho manual em sistemas<span style={{ color: "#F26522" }}>.</span></div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: "#B8BCC2" }}>Startup de software · akiral.com</div>
        </div>
      </div>
    ),
    size,
  );
}
