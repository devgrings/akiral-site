import type { CSSProperties, ReactNode } from "react";
import { Button, Container } from "@/components/ui/primitives";
import { BrowserFrame, PhoneFrame } from "@/components/ui/system";
import { HeroDevices } from "./HeroDevices";
import { PageShell } from "./PageShell";
import { ProjectsGrid } from "./ProjectsGrid";
import { HeroVideo } from "./HeroVideo";
import { InvestorBar } from "./InvestorBar";
import { AkiFilm } from "./AkiFilm";
import { AnimatedTitle } from "./AnimatedTitle";
import { Capabilities } from "./Capabilities";
import { ApproachPipeline } from "./ApproachPipeline";
import { InvestOrbit } from "./InvestOrbit";
import { StackMarquee } from "./StackMarquee";
import { RevealObserver } from "./fx/RevealObserver";
import { SectionMark } from "./SectionMark";
import { SectionRail } from "./SectionRail";
import { getDictionary } from "@/content/dictionary";
import { cases, getCase } from "@/content/cases";
import { config, mailUrl, talkLink } from "@/content/config";
import { caseHref, href, type Locale } from "@/lib/i18n";
import s from "./home.module.css";
import x from "./startup.module.css";

/** Cabeçalho de seção: o fio numerado marca a troca de seção; depois, título e descrição. */
function Head({ n, label, title, text, id }: { n: string; label: string; title: ReactNode; text?: string; id: string }) {
  return (
    <header className={x.head}>
      <SectionMark n={n} label={label} />
      <div className={x.headBody} data-reveal style={{ "--d": 1 } as CSSProperties}>
        <h2 id={id} className={x.headTitle}>{title}</h2>
        {text && <p className={x.headText}>{text}</p>}
      </div>
    </header>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const talk = talkLink(locale);
  const main = getCase("discaai")!;
  const heroVideo = config.heroVideo;
  const film = config.heroFilm?.[locale];

  const stats = (
    <dl className={x.stats}>
      {t.hero.stats.map((f, i) => (
        <div key={f.label} style={{ "--i": i } as CSSProperties}><dt>{f.value}</dt><dd>{f.label}</dd></div>
      ))}
    </dl>
  );

  return (
    <PageShell locale={locale} altHref={href("home", locale === "pt" ? "en" : "pt")}>
      <RevealObserver />
      <SectionRail
        label={locale === "pt" ? "Seções da página" : "Page sections"}
        items={[
          { id: "projetos", label: t.projects.label },
          { id: "competencias", label: t.capabilities.label },
          { id: "abordagem", label: t.approach.label },
          { id: "investidores", label: t.startup.label },
          { id: "perguntas", label: t.faq.label },
        ]}
      />
      <InvestorBar locale={locale} />
      {/* Capa: apresentação da empresa, com o vídeo da Aki à direita e a grade de fundo */}
      <div className={`${heroVideo ? s.heroWrap : ""} ${x.heroBg}`}>
      <span className={x.heroGrid} aria-hidden="true" />
      <span className={x.heroAurora} aria-hidden="true" />
      {heroVideo && <HeroVideo src={heroVideo.src} webm={heroVideo.webm} poster={heroVideo.poster} />}
      <Container>
        <section className={`${s.hero} ${heroVideo ? s.heroOverVideo : ""}`} aria-labelledby="titulo">
          <div className={s.heroText}>
            <p className={x.kicker}><span className={x.kickerLine} aria-hidden="true" />{t.hero.kicker}</p>
            <AnimatedTitle id="titulo" className={s.heroTitle} text={t.hero.title} messy={t.hero.messy} />
            <p className={s.heroLede}>{t.hero.lede}</p>
            <div className={s.heroCta}>
              <Button href="#projetos" icon="down">{t.hero.secondary}</Button>
              <Button href={talk.href} external={talk.external} variant="secondary">{t.nav.cta}</Button>
            </div>
            {stats}
          </div>
          {heroVideo ? (
            <div className={s.heroVideoSpace} data-hero-video-space aria-hidden="true" />
          ) : film ? (
            <div className={s.heroWork}><AkiFilm locale={locale} film={film} /></div>
          ) : (
            <HeroDevices
              desk={<a href={caseHref(main.slug, locale)} className={s.deviceLink}><BrowserFrame src={main.images.desktop} alt={`${main.name[locale]}: ${main.summary[locale]}`} width={2880} height={1800} priority note={main.sampleData ? t.case.sample : undefined} /></a>}
              phone={<a href={caseHref(main.slug, locale)} className={s.deviceLink}><PhoneFrame src={main.images.mobile} alt={`${main.name[locale]}: ${t.case.mobile}`} width={1000} height={2166} /></a>}
              caption={null}
            />
          )}
        </section>
      </Container>
      </div>
      <StackMarquee locale={locale} />

      {/* Portfólio */}
      <section id="projetos" className={`${s.section} ${s.dark} ${x.tech}`} aria-labelledby="titulo-projetos">
        <Container>
          <Head n="01" label={t.projects.label} id="titulo-projetos" title={t.projects.title} text={t.projects.description} />
          <ProjectsGrid cases={cases} locale={locale} labels={{ ...t.projects, sample: t.case.sample }} />
          <div className={x.allLink} data-reveal><Button href={href("work", locale)} variant="secondary" onDark icon="arrow">{t.projects.all}</Button></div>
        </Container>
      </section>

      {/* O que fazemos: cada frente com sua animação */}
      <section id="competencias" className={`${s.section} ${x.techLight}`} aria-labelledby="titulo-competencias">
        <Container>
          <Head n="02" label={t.capabilities.label} id="titulo-competencias" title={t.capabilities.title} text={t.capabilities.description} />
          <Capabilities cap={t.capabilities} />
        </Container>
      </section>

      {/* Como trabalhamos: processo rodando no terminal */}
      <section id="abordagem" className={`${s.section} ${s.dark} ${x.tech}`} aria-labelledby="titulo-abordagem">
        <Container>
          <Head n="03" label={t.approach.label} id="titulo-abordagem" title={t.approach.title} text={t.approach.description} />
          <div data-reveal><ApproachPipeline a={t.approach} /></div>
        </Container>
      </section>

      {/* Investidores */}
      <section id="investidores" className={`${s.section} ${s.dark} ${x.investSec}`} aria-labelledby="titulo-investidores">
        <Container>
          <div className={x.investGrid}>
            <div className={x.investText}>
              <SectionMark n="04" label={t.startup.label} />
              <h2 id="titulo-investidores" className={x.investTitle}>{t.startup.title}</h2>
              <p className={x.investP}>{t.startup.text}</p>
              <div className={s.ctaActions}>
                <Button href={href("invest", locale)} onDark icon="arrow">{t.startup.cta}</Button>
                {config.calUrl && <Button href={config.calUrl} variant="secondary" onDark external>{t.contactCta.schedule}</Button>}
              </div>
            </div>
            <div data-reveal style={{ "--d": 2 } as CSSProperties}><InvestOrbit labels={t.startup.orbit} /></div>
          </div>
        </Container>
      </section>

      {/* Perguntas frequentes (também em FAQPage JSON-LD) */}
      <section id="perguntas" className={s.section} aria-labelledby="titulo-perguntas">
        <Container>
          <div className={s.faqGrid}>
            <Head n="05" label={t.faq.label} id="titulo-perguntas" title={t.faq.title} />
            <div className={s.faq} data-reveal>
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
    <section className={`${s.section} ${s.dark} ${s.contact} ${x.contactGlow}`} aria-labelledby="titulo-contato">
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
