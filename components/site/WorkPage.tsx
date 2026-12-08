import { Container } from "@/components/ui/primitives";
import { PageShell } from "./PageShell";
import { ContactBand } from "./HomePage";
import { ProjectsGrid } from "./ProjectsGrid";
import { RevealObserver } from "./fx/RevealObserver";
import { SectionMark } from "./SectionMark";
import { getDictionary } from "@/content/dictionary";
import { cases } from "@/content/cases";
import { href, type Locale } from "@/lib/i18n";
import s from "./pages.module.css";
import h from "./home.module.css";
import x from "./startup.module.css";

/** Portfólio completo: mesmo bento da home, com o produto próprio em destaque. */
export function WorkPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <PageShell locale={locale} altHref={href("work", locale === "pt" ? "en" : "pt")} current="work">
      <RevealObserver />
      <section className={`${h.dark} ${x.tech}`}>
        <Container>
          <header className={s.pageHead}>
            <SectionMark n={String(cases.length).padStart(2, "0")} label={t.projects.label} />
            <h1 className={s.pageTitle}>{t.work.title}</h1>
            <p className={s.pageLede}>{t.work.description}</p>
          </header>
          <div style={{ paddingBottom: "var(--ak-space-section)" }}>
            <ProjectsGrid cases={cases} locale={locale} labels={{ ...t.projects, sample: t.case.sample }} />
          </div>
        </Container>
      </section>
      <ContactBand locale={locale} />
    </PageShell>
  );
}
