import { notFound } from "next/navigation";
import { CasePage } from "@/components/site/CasePage";
import { cases, getCase } from "@/content/cases";
import { config } from "@/content/config";
import { pageMeta } from "./seo";
import { caseHref, type Locale } from "./i18n";

/** Fábrica das rotas de estudo de caso, compartilhada por PT e EN. */
export function caseRoute(locale: Locale) {
  type Props = { params: Promise<{ slug: string }> };
  return {
    generateStaticParams: () => cases.map((c) => ({ slug: c.slug })),
    generateMetadata: async ({ params }: Props) => {
      const c = getCase((await params).slug);
      if (!c) return {};
      return pageMeta({ locale, title: `${c.name[locale]} | Akiral`, description: c.summary[locale], paths: { pt: caseHref(c.slug, "pt"), en: caseHref(c.slug, "en") } });
    },
    Page: async function Page({ params }: Props) {
      const c = getCase((await params).slug);
      if (!c) notFound();
      const jsonLd = { "@context": "https://schema.org", "@type": "CreativeWork", name: c.name[locale], description: c.summary[locale], url: `${config.url}${caseHref(c.slug, locale)}`, creator: { "@type": "Organization", name: "Akiral" } };
      return (
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
          <CasePage c={c} locale={locale} />
        </>
      );
    },
  };
}
