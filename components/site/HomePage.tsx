import Image from "next/image";
import { Button, Caption, Container, SectionHeader, TextLink } from "@/components/ui/primitives";
import { BrowserFrame, PhoneFrame, SampleNote } from "@/components/ui/system";
import { HeroDevices } from "./HeroDevices";
import { PageShell } from "./PageShell";
import { ProjectsShowcase } from "./ProjectsShowcase";
import { HeroVideo } from "./HeroVideo";
import { InvestorBar } from "./InvestorBar";
import { HeroFacts } from "./HeroFacts";
import { AkiWorkflow } from "./AkiWorkflow";
import { AkiFilm } from "./AkiFilm";
import { AnimatedTitle } from "./AnimatedTitle";
import { ApproachSteps } from "./ApproachSteps";
import { getDictionary } from "@/content/dictionary";
import { cases, getCase } from "@/content/cases";
import { config, mailUrl, talkLink } from "@/content/config";
import { caseHref, href, type Locale } from "@/lib/i18n";
import s from "./home.module.css";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const talk = talkLink(locale);
  const resolve = (target: string) => (target.startsWith("case:") ? caseHref(target.slice(5), locale) : target);
  const caseOf = (target: string) => (target.startsWith("case:") ? getCase(target.slice(5)) : undefined);
  // Capa: o Discaaí, projeto principal (P14).
  const main = getCase("discaai")!;
  const heroVideo = config.heroVideo;
  const film = config.heroFilm?.[locale];

  const facts = (
    <dl className={s.heroFacts}>
      {t.hero.facts.map((f) => (
        <div key={f.label}><dt>{f.label}</dt><dd>{f.text}</dd></div>
      ))}
    </dl>
  );

  return (
    <PageShell locale={locale} altHref={href("home", locale === "pt" ? "en" : "pt")}>
      <InvestorBar locale={locale} />
      {/* Capa: vídeo de fundo (heroVideo) ou filme (heroFilm) se configurados; senão, telas do Discaaí no notebook e no celular */}
      <div className={heroVideo ? s.heroWrap : undefined}>
      {heroVideo && <HeroVideo src={heroVideo.src} webm={heroVideo.webm} poster={heroVideo.poster} />}
      <Container>
        <section className={`${s.hero} ${heroVideo ? s.heroOverVideo : ""}`} aria-labelledby="titulo">
          <div className={s.heroText}>
            <p className={s.kicker}>{t.hero.kicker}</p>
            <AnimatedTitle id="titulo" className={s.heroTitle} text={t.hero.title} />
            <p className={s.heroLede}>{t.hero.lede}</p>
            <div className={s.heroCta}>
              <Button href={talk.href} external={talk.external}>{t.nav.cta}</Button>
              <Button href="#projetos" variant="secondary" icon="down">{t.hero.secondary}</Button>
            </div>
            {!heroVideo && facts}
          </div>
          {/* com o vídeo: a coluna da direita reserva a altura dele, e o resumo vai embaixo, centralizado, depois de um divisor */}
          {heroVideo ? (
            <>
              <div className={s.heroVideoSpace} data-hero-video-space aria-hidden="true" />
              <div className={s.heroBelow}>
                <div className={s.heroDivider} role="presentation" />
                <HeroFacts items={t.hero.facts} />
              </div>
            </>
          ) : film ? (
            <div className={s.heroWork}><AkiFilm locale={locale} film={film} /></div>
          ) : (
            <HeroDevices
              desk={
                <a href={caseHref(main.slug, locale)} className={s.deviceLink}>
                  <BrowserFrame src={main.images.desktop} alt={`${main.name[locale]}: ${main.summary[locale]}`} width={2880} height={1800} priority note={main.sampleData ? t.case.sample : undefined} />
                </a>
              }
              phone={
                <a href={caseHref(main.slug, locale)} className={s.deviceLink}>
                  <PhoneFrame src={main.images.mobile} alt={`${main.name[locale]}: ${t.case.mobile}`} width={1000} height={2166} />
                </a>
              }
              caption={<Caption as="span">{t.hero.caption}</Caption>}
            />
          )}
        </section>
      </Container>
      </div>

      {/* Projetos */}
      <section id="projetos" className={`${s.section} ${s.dark}`} aria-labelledby="titulo-projetos">
        <Container>
          <SectionHeader id="titulo-projetos" title={t.projects.title} description={t.projects.description} />
          <ProjectsShowcase cases={cases} locale={locale} labels={{ ...t.projects, mobile: t.case.mobile, sample: t.case.sample }} />
          <div className={s.allLink}><TextLink href={href("work", locale)}>{t.projects.all}</TextLink></div>
        </Container>
      </section>

      {/* O que fazemos: cartões com imagem, pouco texto */}
      <section id="competencias" className={s.section} aria-labelledby="titulo-competencias">
        <Container>
          <SectionHeader id="titulo-competencias" title={t.capabilities.title} />
          <div className={s.caps}>
            {t.capabilities.items.map((c) => {
              const target = caseOf(c.target);
              return (
                <a key={c.title} href={resolve(c.target)} className={s.cap}>
                  <div className={s.capMedia}>
                    {target && <Image src={target.images.desktop} alt="" width={2880} height={1800} sizes="(max-width: 900px) 100vw, 33vw" />}
                    {target?.sampleData && <SampleNote>{t.case.sample}</SampleNote>}
                  </div>
                  <div className={s.capBody}>
                    <span className={s.capKicker}>{c.kicker}</span>
                    <h3 className={s.capTitle}>{c.title}</h3>
                    <p className={s.capText}>{c.text}</p>
                    <span className={s.capMore}>{c.proof}</span>
                  </div>
                </a>
              );
            })}
          </div>
        </Container>
      </section>

      <Container>
        <AkiWorkflow locale={locale} src={config.workflowVideo.src} poster={config.workflowVideo.poster} />
      </Container>

      {/* Como trabalhamos */}
      <section id="abordagem" className={`${s.section} ${s.tinted}`} aria-labelledby="titulo-abordagem">
        <Container>
          <SectionHeader id="titulo-abordagem" title={t.approach.title} description={t.approach.description} />
          <ApproachSteps phases={t.approach.phases} />
        </Container>
      </section>

      {/* Investidores */}
      <section className={`${s.section} ${s.dark} ${s.invest}`} aria-labelledby="titulo-investidores">
        <Container>
          <div className={s.investGrid}>
            <div className={s.investText}>
              <h2 id="titulo-investidores" className={s.investTitle}>{t.startup.title}</h2>
              <p className={s.ctaText}>{t.startup.text}</p>
              <div className={s.ctaActions}>
                <Button href={href("invest", locale)} onDark icon="arrow">{t.startup.cta}</Button>
                {config.calUrl && <Button href={config.calUrl} variant="secondary" onDark external>{t.contactCta.schedule}</Button>}
              </div>
            </div>
            <a href={href("invest", locale)} className={s.investVisual} tabIndex={-1} aria-hidden="true">
              <BrowserFrame src={main.images.desktop} alt="" width={2880} height={1800} note={main.sampleData ? t.case.sample : undefined} />
            </a>
          </div>
        </Container>
      </section>

      {/* Perguntas frequentes (também em FAQPage JSON-LD) */}
      <section id="perguntas" className={s.section} aria-labelledby="titulo-perguntas">
        <Container>
          <div className={s.faqGrid}>
            <SectionHeader id="titulo-perguntas" title={t.faq.title} />
            <div className={s.faq}>
              {t.faq.items.map((f) => (
                <details key={f.q} className={s.faqItem}>
                  <summary><h3>{f.q}</h3></summary>
                  <p>{f.a}</p>
                </details>
              ))}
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
    <section className={`${s.section} ${s.dark} ${s.contact}`} aria-labelledby="titulo-contato">
      <Container>
        <div className={s.cta}>
          <h2 id="titulo-contato" className={s.ctaTitle}>{t.contactCta.title}</h2>
          <div className={s.ctaSide}>
            <p className={s.ctaText}>{t.contactCta.text}</p>
            <div className={s.ctaActions}>
              {config.calUrl && <Button href={config.calUrl} onDark external>{t.contactCta.schedule}</Button>}
              <Button href={mailUrl(t.contactCta.mailSubject)} variant={config.calUrl ? "secondary" : undefined} onDark>{t.contactCta.email}</Button>
              <Button href={href("contact", locale)} variant="secondary" onDark>{t.contactCta.page}</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
