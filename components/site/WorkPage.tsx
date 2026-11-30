import Image from "next/image";
import { Badge, Button, Caption, Container } from "@/components/ui/primitives";
import { SampleNote } from "@/components/ui/system";
import { PageShell } from "./PageShell";
import { ContactBand } from "./HomePage";
import { getDictionary } from "@/content/dictionary";
import { cases } from "@/content/cases";
import { caseHref, href, type Locale } from "@/lib/i18n";
import s from "./pages.module.css";

export function WorkPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <PageShell locale={locale} altHref={href("work", locale === "pt" ? "en" : "pt")} current="work">
      <Container>
        <header className={s.pageHead}>
          <Caption>{t.projects.label}</Caption>
          <h1 className={s.pageTitle}>{t.work.title}</h1>
          <p className={s.pageLede}>{t.work.description}</p>
        </header>
        <ol className={s.workList}>
          {cases.map((c, i) => (
            <li key={c.slug} className={s.workItem}>
              <a className={s.workShot} href={caseHref(c.slug, locale)} aria-label={`${t.projects.caseStudy}: ${c.name[locale]}`}>
                <Image src={c.images.desktop} alt="" width={2880} height={1800} sizes="(max-width: 1000px) 100vw, 60vw" style={{ width: "100%", height: "auto", borderRadius: "var(--ak-radius-lg)", border: "1px solid var(--ak-color-border)" }} priority={i === 0} />
                {c.sampleData && <SampleNote>{t.case.sample}</SampleNote>}
              </a>
              <div className={s.workInfo}>
                <Caption index={i + 1}>{c.kind === "client" ? t.projects.client : t.projects.product}</Caption>
                <h2 className={s.workName}><a href={caseHref(c.slug, locale)}>{c.name[locale]}</a></h2>
                <p className={s.muted}>{c.summary[locale]}</p>
                <p><Badge>{c.segment[locale]}</Badge>{c.location && <span className={s.muted} style={{ marginLeft: 10, fontSize: "var(--ak-text-small)" }}>{c.location[locale]}</span>}</p>
                <div className={s.actions}>
                  <Button href={caseHref(c.slug, locale)}>{t.projects.caseStudy}</Button>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Container>
      <ContactBand locale={locale} />
    </PageShell>
  );
}
