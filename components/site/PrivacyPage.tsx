import { Caption, Container } from "@/components/ui/primitives";
import { PageShell } from "./PageShell";
import { getDictionary } from "@/content/dictionary";
import { href, type Locale } from "@/lib/i18n";
import s from "./pages.module.css";

export function PrivacyPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <PageShell locale={locale} altHref={href("privacy", locale === "pt" ? "en" : "pt")}>
      <Container>
        <header className={s.pageHead}>
          <Caption>{t.privacy.updated}</Caption>
          <h1 className={s.pageTitle}>{t.privacy.title}</h1>
        </header>
        <div className={s.legal}>
          {t.privacy.sections.map((x) => (<section key={x.h}><h2>{x.h}</h2><p>{x.p}</p></section>))}
        </div>
      </Container>
    </PageShell>
  );
}
