import { Button, Caption, Container, Em, Eyebrow, SectionHeader, TextLink } from "@/components/ui/primitives";
import { Tabs } from "@/components/ui/Tabs";
import { PageShell } from "./PageShell";
import { FlowDemo } from "./FlowDemo";
import { ProjectsShowcase } from "./ProjectsShowcase";
import { getDictionary } from "@/content/dictionary";
import { cases } from "@/content/cases";
import { config, whatsappUrl } from "@/content/config";
import { caseHref, href, type Locale } from "@/lib/i18n";
import s from "./home.module.css";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const demoLabels = { badge: t.demoBadge, note: t.demoNote, run: t.run, rerun: t.rerun };
  const resolve = (target: string) => (target.startsWith("case:") ? caseHref(target.slice(5), locale) : target);

  return (
    <PageShell locale={locale} altHref={href("home", locale === "pt" ? "en" : "pt")}>
      {/* 1 · Capa */}
      <Container>
        <section className={s.hero} aria-labelledby="titulo">
          <div>
            <Eyebrow>{t.descriptor}</Eyebrow>
            <h1 id="titulo" className={s.heroTitle}>{t.hero.titleStart}<Em>{t.hero.titleEm}</Em></h1>
            <p className={s.heroLede}>{t.hero.lede}</p>
            <div className={s.heroCta}>
              <Button href={href("contact", locale)}>{t.nav.cta}</Button>
              <Button href="#projetos" variant="secondary">{t.hero.secondary} ↓</Button>
            </div>
          </div>
          <FlowDemo demo={t.hero.demo} labels={demoLabels} autoplay />
        </section>
      </Container>

      {/* 2 · Projetos */}
      <section id="projetos" className={`${s.section} ${s.dark}`} aria-labelledby="titulo-projetos">
        <Container>
          <SectionHeader id="titulo-projetos" label={t.projects.label} title={<>{t.projects.titleStart}<Em>{t.projects.titleEm}</Em></>} description={t.projects.description} />
          <ProjectsShowcase cases={cases} locale={locale} labels={t.projects} />
          <div className={s.allLink}><TextLink href={href("work", locale)}>{t.projects.all} →</TextLink></div>
        </Container>
      </section>

      {/* 3 · Competências */}
      <section id="competencias" className={s.section} aria-labelledby="titulo-competencias">
        <Container>
          <SectionHeader id="titulo-competencias" label={t.capabilities.label} title={<>{t.capabilities.titleStart}<Em>{t.capabilities.titleEm}</Em></>} description={t.capabilities.description} />
          <div className={s.caps}>
            {t.capabilities.items.map((c) => (
              <article key={c.title} className={s.cap}>
                <Caption>{c.kicker}</Caption>
                <h3 className={s.capTitle}>{c.title}</h3>
                <p className={s.capText}>{c.text}</p>
                <TextLink href={resolve(c.target)}>{c.proof} →</TextLink>
              </article>
            ))}
          </div>
          <p className={s.aiNote}><Caption as="span">{locale === "pt" ? "IA" : "AI"}</Caption>{t.capabilities.aiNote}</p>
        </Container>
      </section>

      {/* 4 · Em funcionamento */}
      <section id="demonstracoes" className={`${s.section} ${s.border}`} aria-labelledby="titulo-demos">
        <Container>
          <SectionHeader id="titulo-demos" label={t.demos.label} title={<>{t.demos.titleStart}<Em>{t.demos.titleEm}</Em></>} description={t.demos.description} />
          <Tabs label={t.demos.tabsLabel} items={t.demos.items.map((d) => ({
            id: d.id,
            label: d.name,
            content: (<><p className={s.capText} style={{ marginBottom: "var(--ak-space-5)" }}>{d.intro}</p><FlowDemo demo={d} labels={demoLabels} layout="grid" /></>),
          }))} />
        </Container>
      </section>

      {/* 5 · Abordagem */}
      <section id="abordagem" className={`${s.section} ${s.border}`} aria-labelledby="titulo-abordagem">
        <Container>
          <SectionHeader id="titulo-abordagem" label={t.approach.label} title={<>{t.approach.titleStart}<Em>{t.approach.titleEm}</Em></>} description={t.approach.description} />
          <ol className={s.phases}>
            {t.approach.phases.map((p, i) => (
              <li key={p.name} className={s.phase}>
                <span className={s.phaseNum}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={s.phaseName}>{p.name}</h3>
                <Caption>{p.steps}</Caption>
                <p className={s.phaseText}>{p.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 6 · Sobre (prévia) */}
      <section className={`${s.section} ${s.border}`} aria-label={t.nav.about}>
        <Container>
          <div className={s.teaser}>
            <div className={s.teaserLabel}><Caption>{t.aboutTeaser.label}</Caption></div>
            <div className={s.teaserBody}>
              <p className={s.teaserText}>{t.aboutTeaser.text}</p>
              <Button href={href("about", locale)} variant="secondary">{t.aboutTeaser.cta} →</Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 7 · Contato */}
      <ContactBand locale={locale} />
    </PageShell>
  );
}

/** Chamada de contato reutilizada no fim das páginas. */
export function ContactBand({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section className={`${s.section} ${s.dark}`} aria-labelledby="titulo-contato">
      <Container>
        <div className={s.cta}>
          <h2 id="titulo-contato" className={s.ctaTitle}>{t.contactCta.titleStart}<Em>{t.contactCta.titleEm}</Em></h2>
          <div className={s.ctaSide}>
            <p className={s.ctaText}>{t.contactCta.text}</p>
            <div className={s.ctaActions}>
              <Button href={whatsappUrl(t.contactCta.waMessage)} onDark external>{t.contactCta.whatsapp}</Button>
              {config.calUrl && <Button href={config.calUrl} variant="secondary" onDark external>{t.contactCta.schedule}</Button>}
              {config.email && <Button href={`mailto:${config.email}`} variant="secondary" onDark>{t.contactCta.email}</Button>}
              <Button href={href("contact", locale)} variant="secondary" onDark>{t.contactCta.page}</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
