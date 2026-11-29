import { Button, Caption, Container, SectionHeader, TextLink } from "@/components/ui/primitives";
import { BrowserFrame, PhoneFrame } from "@/components/ui/system";
import { PageShell } from "./PageShell";
import { ProjectsShowcase } from "./ProjectsShowcase";
import { getDictionary } from "@/content/dictionary";
import { cases, getCase, hostOf } from "@/content/cases";
import { config, whatsappUrl } from "@/content/config";
import { caseHref, href, type Locale } from "@/lib/i18n";
import s from "./home.module.css";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const resolve = (target: string) => (target.startsWith("case:") ? caseHref(target.slice(5), locale) : target);
  // Capa com trabalho real (sem simulações): desktop da Rotta Garage + celular da Garagem Clean Car.
  const rotta = getCase("rotta-garage")!;
  const cleancar = getCase("garagem-clean-car")!;

  return (
    <PageShell locale={locale} altHref={href("home", locale === "pt" ? "en" : "pt")}>
      {/* Capa */}
      <Container>
        <section className={s.hero} aria-labelledby="titulo">
          <div>
            <p className={s.kicker}>{t.hero.kicker}</p>
            <h1 id="titulo" className={s.heroTitle}>{t.hero.title}</h1>
            <p className={s.heroLede}>{t.hero.lede}</p>
            <div className={s.heroCta}>
              <Button href={href("contact", locale)}>{t.nav.cta}</Button>
              <Button href="#projetos" variant="secondary">{t.hero.secondary}</Button>
            </div>
          </div>
          <figure className={s.heroWork}>
            <a href={caseHref(rotta.slug, locale)} className={s.heroDesk} aria-label={rotta.name}>
              <BrowserFrame url={hostOf(rotta.url)} src={rotta.images.desktop} alt={`${rotta.name}: ${rotta.summary[locale]}`} width={2880} height={1800} priority />
            </a>
            <a href={caseHref(cleancar.slug, locale)} className={s.heroPhone} aria-label={cleancar.name}>
              <PhoneFrame src={cleancar.images.mobile} alt={`${cleancar.name}: ${cleancar.summary[locale]}`} width={1000} height={2166} />
            </a>
            <figcaption className={s.heroCaption}><Caption as="span">{t.hero.caption}</Caption></figcaption>
          </figure>
        </section>
      </Container>

      {/* Projetos */}
      <section id="projetos" className={`${s.section} ${s.dark}`} aria-labelledby="titulo-projetos">
        <Container>
          <SectionHeader id="titulo-projetos" label={t.projects.label} title={t.projects.title} description={t.projects.description} />
          <ProjectsShowcase cases={cases} locale={locale} labels={t.projects} />
          <div className={s.allLink}><TextLink href={href("work", locale)}>{t.projects.all}</TextLink></div>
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
