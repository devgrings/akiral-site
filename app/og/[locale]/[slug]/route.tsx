import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cases, getCase } from "@/content/cases";

/**
 * Imagem de compartilhamento de cada projeto (1200 × 630), gerada no build: a captura real
 * do projeto num navegador escuro, com nome, tipo e o logo da Akiral (auditoria de SEO, 12/2026).
 */
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return cases.flatMap((c) => (["pt", "en"] as const).map((locale) => ({ locale, slug: c.slug })));
}

const dataUri = (file: string, mime: string) => `data:${mime};base64,${readFileSync(join(process.cwd(), "public", file)).toString("base64")}`;

export async function GET(_req: Request, { params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: l, slug } = await params;
  const c = getCase(slug);
  if (!c || (l !== "pt" && l !== "en")) return new Response("Not found", { status: 404 });
  const locale = l;
  const shot = dataUri(c.images.desktop, "image/jpeg");
  const logo = dataUri("brand/akiral-logo-light.png", "image/png");
  const kind = c.kind === "product" ? (locale === "pt" ? "Produto próprio" : "In-house product") : (locale === "pt" ? "Projeto de cliente" : "Client project");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "linear-gradient(135deg, #2a140a 0%, #0A0B0D 50%)", fontFamily: "sans-serif", color: "#F2F2F2", position: "relative", overflow: "hidden" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 520, padding: "64px 0 64px 64px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={164} height={70} alt="" />
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", alignSelf: "flex-start", fontSize: 22, color: "#FFA33A", border: "1px solid rgba(242,101,34,0.6)", background: "rgba(242,101,34,0.14)", borderRadius: 999, padding: "8px 18px" }}>{kind}</div>
            <div style={{ display: "flex", fontSize: 64, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02 }}>{c.name[locale]}</div>
            <div style={{ display: "flex", fontSize: 26, color: "#B8BCC2", lineHeight: 1.35 }}>{c.segment[locale]}</div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 600, top: 110, width: 900, display: "flex", flexDirection: "column", borderRadius: 18, overflow: "hidden", border: "1px solid rgba(255,255,255,0.14)", background: "#16181C", boxShadow: "0 40px 80px rgba(0,0,0,0.8)" }}>
          <div style={{ display: "flex", gap: 10, padding: "14px 18px", background: "#16181C" }}>
            <div style={{ width: 14, height: 14, borderRadius: 14, background: "#FF5F57", display: "flex" }} />
            <div style={{ width: 14, height: 14, borderRadius: 14, background: "#FEBC2E", display: "flex" }} />
            <div style={{ width: 14, height: 14, borderRadius: 14, background: "#28C840", display: "flex" }} />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot} width={900} height={563} alt="" style={{ objectFit: "cover" }} />
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
