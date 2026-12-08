import type { CSSProperties } from "react";
import { Button, Container } from "@/components/ui/primitives";
import { PageShell } from "./PageShell";
import { ContactBand } from "./HomePage";
import { Founders } from "./Founders";
import { SectionMark } from "./SectionMark";
import { RevealObserver } from "./fx/RevealObserver";
import { getDictionary } from "@/content/dictionary";
import { config } from "@/content/config";
import { href, homeAnchor, type Locale } from "@/lib/i18n";
import h from "./home.module.css";
import x from "./startup.module.css";

/** Sobre: quem somos, a história, propósito/visão/missão, o que não fazemos e os fundadores. */
export function AboutPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const a = t.about;
  return (
    <PageShell locale={locale} altHref={href("about", locale === "pt" ? "en" : "pt")} current="about">
      <RevealObserver />
      <section className={`${h.dark} ${x.tech}`}>
        <Container>
          <header className={x.pHero}>
            <div className={x.pHeroText}>
              <p className={x.kicker}><span className={x.kickerLine} aria-hidden="true" />{a.label}</p>
              <h1 className={x.pTitle}>{a.title}</h1>
              <p className={x.pLede}>{a.lede}</p>
            </div>
          </header>
        </Container>
      </section>

      <section className={x.block}>
        <Container>
          <SectionMark n="01" label={a.storyTitle} />
          <div className={x.split2}>
            <h2 data-reveal>{a.storyTitle}</h2>
            <div className={x.prose} data-reveal style={{ "--d": 1 } as CSSProperties}>{a.story.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
          <div className={x.trio}>
            {a.blocks.map((b, i) => (
              <div key={b.title} data-reveal style={{ "--d": i } as CSSProperties}><h3>{b.title}</h3><p>{b.text}</p></div>
            ))}
          </div>
        </Container>
      </section>

      <section className={x.block}>
        <Container>
          <SectionMark n="02" label={a.principlesTitle} />
          <div className={x.split2}>
            <h2 data-reveal>{a.principlesTitle}</h2>
            <ul className={x.nots} data-reveal style={{ "--d": 1 } as CSSProperties}>{a.principles.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </Container>
      </section>

      {config.people.length > 0 && (
        <section className={x.block}>
          <Container>
            <SectionMark n="03" label={a.peopleTitle} />
            <div className={x.split2}>
              <h2 data-reveal>{a.peopleTitle}</h2>
              <div className={x.prose} data-reveal style={{ "--d": 1 } as CSSProperties}><p>{a.peopleText}</p></div>
            </div>
            <div style={{ marginTop: "clamp(1.5rem, 1rem + 2vw, 3rem)" }}><Founders locale={locale} /></div>
          </Container>
        </section>
      )}

      <section className={x.block}>
        <Container>
          <SectionMark n="04" label={a.howTitle} />
          <div className={x.split2}>
            <h2 data-reveal>{a.howTitle}</h2>
            <div className={x.prose} data-reveal style={{ "--d": 1 } as CSSProperties}>
              <p>{a.howText}</p>
              <div><Button href={homeAnchor("abordagem", locale)} variant="secondary" icon="arrow">{a.howLink}</Button></div>
            </div>
          </div>
        </Container>
      </section>

      <ContactBand locale={locale} />
    </PageShell>
  );
}
