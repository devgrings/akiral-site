import { ImageResponse } from "next/og";

export const alt = "Akiral — Transformamos trabalho manual em sistemas.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagem de compartilhamento (WhatsApp, LinkedIn) gerada no build. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F7F7F4", padding: 72, fontFamily: "sans-serif", color: "#111418" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 40, fontWeight: 700, letterSpacing: -2 }}>
          <svg width="52" height="52" viewBox="0 0 40 40"><path d="M7 35 20 6l13 29" fill="none" stroke="#111418" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /><circle cx="20" cy="25.5" r="4.6" fill="#16C47F" /></svg>
          akiral
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -4, lineHeight: 1.02, maxWidth: 980 }}>Transformamos trabalho manual em sistemas.</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: "#4D545E" }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: "#16C47F" }} />
            Engenharia digital aplicada · akiral.com
          </div>
        </div>
      </div>
    ),
    size,
  );
}
