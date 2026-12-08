import type { Metadata } from "next";
import { alternates, caseHref, routes, type Locale } from "./i18n";
import { config } from "@/content/config";
import { getDictionary } from "@/content/dictionary";
import { getCase, type Case } from "@/content/cases";

/** Metadados padrão de uma página bilíngue (06-arquitetura.md §8). */
export function pageMeta({ locale, title, description, paths, image }: { locale: Locale; title: string; description: string; paths: Record<Locale, string>; image?: { url: string; alt: string } }): Metadata {
  // imagem própria quando a página tem uma (projetos); senão, o card institucional
  const social = image ?? { url: "/opengraph-image", alt: title };
  return {
    title,
    description,
    alternates: alternates(paths, locale),
    openGraph: {
      type: "website",
      siteName: config.name,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      alternateLocale: locale === "pt" ? ["en_US"] : ["pt_BR"],
      url: paths[locale],
      title,
      description,
      images: [{ ...social, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [social] },
  };
}

const abs = (p: string) => `${config.url}${p === "/" ? "" : p}`;
const ORG_ID = `${config.url}/#organizacao`;

/**
 * Dados estruturados da home (SEO e buscas com IA): organização, site, produto e perguntas frequentes,
 * num único @graph com IDs estáveis para que buscadores e assistentes liguem as entidades.
 */
export function homeJsonLd(locale: Locale) {
  const t = getDictionary(locale);
  const product = getCase("discaai")!;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: config.name,
        url: config.url,
        logo: `${config.url}/brand/akiral-logo-dark.png`,
        slogan: t.hero.title,
        description: t.meta.homeDescription,
        areaServed: "BR",
        knowsAbout: locale === "pt"
          ? ["automação de processos", "desenvolvimento de software sob medida", "sites", "sistemas web", "software de vendas por telefone", "integração com WhatsApp"]
          : ["process automation", "custom software development", "websites", "web systems", "phone sales software", "WhatsApp integration"],
        founder: config.people.map((p) => ({
          "@type": "Person",
          name: p.name,
          jobTitle: p.role[locale],
          ...(p.linkedin ? { sameAs: [p.linkedin] } : {}),
        })),
        contactPoint: [
          { "@type": "ContactPoint", contactType: "customer support", email: config.email, availableLanguage: ["Portuguese", "English"], ...(config.calUrl ? { url: config.calUrl } : {}) },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${config.url}/#site`,
        url: config.url,
        name: config.name,
        inLanguage: locale === "pt" ? "pt-BR" : "en",
        publisher: { "@id": ORG_ID },
      },
      productJsonLd(product, locale, false),
      {
        "@type": "FAQPage",
        "@id": `${abs(routes.home[locale])}#perguntas`,
        mainEntity: t.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

/** Produto próprio como SoftwareApplication; projetos de clientes como CreativeWork. */
export function productJsonLd(c: Case, locale: Locale, withContext = true) {
  const url = abs(caseHref(c.slug, locale));
  const base = {
    ...(withContext ? { "@context": "https://schema.org" } : {}),
    name: c.name[locale],
    description: c.summary[locale],
    url,
    image: `${config.url}${c.images.desktop}`,
    inLanguage: locale === "pt" ? "pt-BR" : "en",
  };
  return c.kind === "product"
    ? { ...base, "@type": "SoftwareApplication", "@id": `${url}#produto`, applicationCategory: "BusinessApplication", operatingSystem: "Web", publisher: { "@id": ORG_ID }, creator: { "@id": ORG_ID } }
    : { ...base, "@type": "CreativeWork", "@id": `${url}#projeto`, creator: { "@id": ORG_ID }, genre: c.segment[locale] };
}
