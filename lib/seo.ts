import type { Metadata } from "next";
import { alternates, type Locale } from "./i18n";
import { config } from "@/content/config";

/** Metadados padrão de uma página bilíngue (06-arquitetura.md §8). */
export function pageMeta({ locale, title, description, paths }: { locale: Locale; title: string; description: string; paths: Record<Locale, string> }): Metadata {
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
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

export const organizationJsonLd = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: config.name,
  url: config.url,
  logo: `${config.url}/icon.svg`,
  description: locale === "pt" ? "Engenharia digital aplicada." : "Applied digital engineering.",
  contactPoint: [{ "@type": "ContactPoint", contactType: "customer service", telephone: `+${config.whatsapp.number}`, availableLanguage: ["Portuguese", "English"] }],
});
