import type { MetadataRoute } from "next";
import { config } from "@/content/config";
import { cases } from "@/content/cases";
import { caseHref, routes, type Locale } from "@/lib/i18n";

const abs = (p: string) => `${config.url}${p === "/" ? "" : p}`;

function entry(paths: Record<Locale, string>): MetadataRoute.Sitemap {
  const languages = { "pt-BR": abs(paths.pt), en: abs(paths.en), "x-default": abs(paths.pt) };
  return (["pt", "en"] as const).map((l) => ({ url: abs(paths[l]), alternates: { languages } }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entry(routes.home),
    ...entry(routes.work),
    ...cases.flatMap((c) => entry({ pt: caseHref(c.slug, "pt"), en: caseHref(c.slug, "en") })),
    ...entry(routes.invest),
    ...entry(routes.about),
    ...entry(routes.contact),
    ...entry(routes.privacy),
  ];
}
