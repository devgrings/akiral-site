import { Button, Caption, Container, SectionHeader, TextLink } from "@/components/ui/primitives";
import { BrowserFrame, PhoneFrame } from "@/components/ui/system";
import { PageShell } from "./PageShell";
import { ProjectsShowcase } from "./ProjectsShowcase";
import { getDictionary } from "@/content/dictionary";
import { cases, getCase } from "@/content/cases";
import { config, talkLink, whatsappUrl } from "@/content/config";
import { caseHref, href, type Locale } from "@/lib/i18n";
import s from "./home.module.css";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const talk = talkLink(locale);
  const resolve = (target: string) => (target.startsWith("case:") ? caseHref(target.slice(5), locale) : target);
  // Capa com trabalho real (sem simulações): o Discaaí, projeto principal (P14).
  const main = getCase("discaai")!;
  const mainName = main.name[locale];

  return (
    <PageShell locale={locale} altHref={href("home", locale === "pt" ? "en" : "pt")}>
      {/* Capa */}
      <Container>
        <section className={s.hero} aria-labelledby="titulo">
          <div className={s.heroText}>
            <p className={s.kicker}>{t.hero.kicker}</p>
            <h1 id="titulo" className={s.heroTitle}>{t.hero.title}</h1>
            <p className={s.heroLede}>{t.hero.lede}</p>
            <dl className={s.heroFacts}>
              {t.hero.facts.map((f) => (
                <div key={f.label}><dt>{f.label}</dt><dd>{f.text}</dd></div>
              ))}
            </dl>
            <div className={s.heroCta}>
              <Button href={talk.href} external={talk.external}>{t.nav.cta}</Button>
              <Button href="#projetos" variant="secondary">{t.hero.secondary}</Button>
            </div>
          </div>
          <figure className={s.heroWork}>
            <a href={caseHref(main.slug, locale)} className={s.heroDesk} aria-label={mainName}>
              <BrowserFrame src={main.images.desktop} alt={`${mainName}: ${main.summary[locale]}`} width={2880} height={1800} priority />
            </a>
            <a href={caseHref(main.slug, locale)} className={s.heroPhone} aria-label={`${mainName}, ${t.case.mobile.toLowerCase()}`}>
              <PhoneFrame src={main.images.mobile} alt={`${mainName}: ${t.case.mobile}`} width={1000} height={2166} />
            </a>
            <figcaption className={s.heroCaption}><Caption as="span">{t.hero.caption}</Caption></figcaption>
          </figure>
        </section>
      </Container>

      {/* Projetos */}
      <section id="projetos" className={`${s.section} ${s.dark}`} aria-labelledby="titulo-projetos">
        <Container>
          <SectionHeader id="titulo-projetos" label={t.projects.label} title={t.projects.title} description={t.projects.description} />
          <ProjectsShowcase cases={cases} locale={locale} labels={{ ...t.projects, mobile: t.case.mobile }} />
          <div className={s.allLink}><TextLink href={href("work", locale)}>{t.projects.all}</TextLink></div>
        </Container>
      </section>

      {/* Investidores */}
      <section className={`${s.section} ${s.investBand}`} aria-labelledby="titulo-investidores">
        <Container>
          <div className={s.cta}>
            <div>
              <Caption>{t.startup.label}</Caption>
              <h2 id="titulo-investidores" className={s.investTitle}>{t.startup.title}</h2>
            </div>
            <div className={s.ctaSide}>
              <p className={s.ctaText}>{t.startup.text}</p>
              <div className={s.ctaActions}>
                <Button href={href("invest", locale)}>{t.startup.cta}</Button>
                {config.calUrl && <Button href={config.calUrl} variant="secondary" external>{t.contactCta.schedule}</Button>}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* O que fazemos */}
      <section id="competencias" className={s.section} aria-labelledby="titulo-competencias">
        <Container>
          <SectionHeader id="titulo-competencias" label={t.capabilities.label} title={t.capabilities.title} description={t.capabilities.description} />
          <div className={s.caps}>
            {t.capabilities.items.map((c) => (
              <article key={c.title} className={s.cap}>
                <Caption>{c.kicker}</Caption>
                <h3 className={s.capTitle}>{c.title}</h3>
                <p className={s.capText}>{c.text}</p>
                <TextLink href={resolve(c.target)}>{c.proof}</TextLink>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Como trabalhamos */}
      <section id="abordagem" className={`${s.section} ${s.border}`} aria-labelledby="titulo-abordagem">
        <Container>
          <SectionHeader id="titulo-abordagem" label={t.approach.label} title={t.approach.title} description={t.approach.description} />
          <ol className={s.phases}>
            {t.approach.phases.map((p, i) => (
              <li key={p.name} className={s.phase}>
                <span className={s.phaseNum}>{i + 1}</span>
                <h3 className={s.phaseName}>{p.name}</h3>
                <Caption>{p.steps}</Caption>
                <p className={s.phaseText}>{p.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Sobre (prévia) */}
      <section className={`${s.section} ${s.border}`} aria-label={t.nav.about}>
        <Container>
          <div className={s.teaser}>
            <div className={s.teaserLabel}><Caption>{t.aboutTeaser.label}</Caption></div>
            <div className={s.teaserBody}>
              <p className={s.teaserText}>{t.aboutTeaser.text}</p>
              <Button href={href("about", locale)} variant="secondary">{t.aboutTeaser.cta}</Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Perguntas frequentes (também em FAQPage JSON-LD, para buscadores e assistentes de IA) */}
      <section id="perguntas" className={`${s.section} ${s.border}`} aria-labelledby="titulo-perguntas">
        <Container>
          <SectionHeader id="titulo-perguntas" label={t.faq.label} title={t.faq.title} />
          <div className={s.faq}>
            {t.faq.items.map((f, i) => (
              <details key={f.q} className={s.faqItem} open={i === 0}>
                <summary><h3>{f.q}</h3></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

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
          <h2 id="titulo-contato" className={s.ctaTitle}>{t.contactCta.title}</h2>
          <div className={s.ctaSide}>
            <p className={s.ctaText}>{t.contactCta.text}</p>
            <div className={s.ctaActions}>
              {config.calUrl && <Button href={config.calUrl} onDark external>{t.contactCta.schedule}</Button>}
              <Button href={whatsappUrl(t.contactCta.waMessage)} variant={config.calUrl ? "secondary" : undefined} onDark external>{t.contactCta.whatsapp}</Button>
              {config.email && <Button href={`mailto:${config.email}`} variant="secondary" onDark>{t.contactCta.email}</Button>}
              <Button href={href("contact", locale)} variant="secondary" onDark>{t.contactCta.page}</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
