import type { MetadataRoute } from "next";
import { config } from "@/content/config";
import { cases } from "@/content/cases";
import { caseHref, routes, type Locale } from "@/lib/i18n";

const abs = (p: string) => `${config.url}${p === "/" ? "" : p}`;

function entry(paths: Record<Locale, string>, priority: number): MetadataRoute.Sitemap {
  const languages = { "pt-BR": abs(paths.pt), en: abs(paths.en) };
  return (["pt", "en"] as const).map((l) => ({ url: abs(paths[l]), lastModified: new Date("2026-11-29"), priority, alternates: { languages } }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entry(routes.home, 1),
    ...entry(routes.work, 0.9),
    ...cases.flatMap((c) => entry({ pt: caseHref(c.slug, "pt"), en: caseHref(c.slug, "en") }, 0.8)),
    ...entry(routes.invest, 0.8),
    ...entry(routes.about, 0.7),
    ...entry(routes.contact, 0.7),
    ...entry(routes.privacy, 0.3),
  ];
}
