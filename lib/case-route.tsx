import { notFound } from "next/navigation";
import { CasePage } from "@/components/site/CasePage";
import { cases, getCase } from "@/content/cases";
import { config } from "@/content/config";
import { pageMeta, productJsonLd } from "./seo";
import { caseHref, type Locale } from "./i18n";

/** Fábrica das rotas de estudo de caso, compartilhada por PT e EN. */
export function caseRoute(locale: Locale) {
  type Props = { params: Promise<{ slug: string }> };
  return {
    generateStaticParams: () => cases.map((c) => ({ slug: c.slug })),
    generateMetadata: async ({ params }: Props) => {
      const c = getCase((await params).slug);
      if (!c) return {};
      return pageMeta({ locale, title: `${c.name[locale]} | Akiral`, description: c.summary[locale], paths: { pt: caseHref(c.slug, "pt"), en: caseHref(c.slug, "en") }, image: { url: `/og/${locale}/${c.slug}`, alt: c.name[locale] } });
    },
    Page: async function Page({ params }: Props) {
      const c = getCase((await params).slug);
      if (!c) notFound();
      const jsonLd = { ...productJsonLd(c, locale), creator: { "@type": "Organization", "@id": `${config.url}/#organizacao`, name: config.name, url: config.url } };
      return (
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
          <CasePage c={c} locale={locale} />
        </>
      );
    },
  };
}
