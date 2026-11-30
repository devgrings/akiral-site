import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { FontLabLoader } from "./FontLabLoader";
import { getDictionary } from "@/content/dictionary";
import type { Locale } from "@/lib/i18n";
import s from "./layout.module.css";

/** Estrutura comum: link de pular, cabeçalho, conteúdo principal e rodapé. */
export function PageShell({ locale, altHref, current, children }: { locale: Locale; altHref: string; current?: "work" | "about" | "contact" | "invest"; children: ReactNode }) {
  const t = getDictionary(locale);
  return (
    <>
      <a className={s.skip} href="#conteudo">{t.nav.skip}</a>
      <SiteHeader locale={locale} nav={t.nav} waMessage={t.contactCta.waMessage} altHref={altHref} current={current} />
      <main id="conteudo" tabIndex={-1}>{children}</main>
      <SiteFooter locale={locale} t={t} altHref={altHref} />
      <FontLabLoader />
    </>
  );
}
