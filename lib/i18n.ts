export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];

/** Rotas por idioma. PT na raiz, EN em /en (06-arquitetura.md §2). */
export const routes = {
  home: { pt: "/", en: "/en" },
  work: { pt: "/projetos", en: "/en/work" },
  about: { pt: "/sobre", en: "/en/about" },
  contact: { pt: "/contato", en: "/en/contact" },
  invest: { pt: "/investir", en: "/en/invest" },
  privacy: { pt: "/privacidade", en: "/en/privacy" },
} as const;

export type RouteKey = keyof typeof routes;

export const href = (key: RouteKey, locale: Locale) => routes[key][locale];
/** Âncora de seção da home sem barra extra: "/#abordagem" e "/en#abordagem". */
export const homeAnchor = (id: string, locale: Locale) => `${routes.home[locale]}#${id}`;
export const caseHref =(slug: string, locale: Locale) => `${routes.work[locale]}/${slug}`;

/** Metadados de idioma alternativo (hreflang) para uma rota. */
export function alternates(paths: Record<Locale, string>, locale: Locale) {
  return {
    canonical: paths[locale],
    languages: { "pt-BR": paths.pt, en: paths.en, "x-default": paths.pt },
  };
}
