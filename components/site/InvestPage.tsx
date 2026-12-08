import type { CSSProperties } from "react";
import { Button, Container } from "@/components/ui/primitives";
import { PageShell } from "./PageShell";
import { Founders } from "./Founders";
import { InvestOrbit } from "./InvestOrbit";
import { SectionMark } from "./SectionMark";
import { RevealObserver } from "./fx/RevealObserver";
import { getDictionary } from "@/content/dictionary";
import { config, mailUrl } from "@/content/config";
import { href, type Locale } from "@/lib/i18n";
import h from "./home.module.css";
import x from "./startup.module.css";

/**
 * Investir: quem somos, por que investir, o que já está no ar, o que buscamos,
 * como é a conversa e os fundadores. Sem números inventados (F3).
 */
export function InvestPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const v = t.invest;
  const mail = mailUrl(v.mailSubject);
  const d = (n: number) => ({ "--d": n }) as CSSProperties;

  const Actions = ({ onDark = false }: { onDark?: boolean }) => (
    <div className={x.pActions}>
      {config.calUrl && <Button href={config.calUrl} external onDark={onDark}>{v.schedule}</Button>}
      <Button href={mail} variant="secondary" onDark={onDark}>{v.emailCta}</Button>
    </div>
  );

  return (
    <PageShell locale={locale} altHref={href("invest", locale === "pt" ? "en" : "pt")} current="invest">
      <RevealObserver />
      <section className={`${h.dark} ${x.tech} ${x.investSec}`}>
        <Container>
          <div className={`${x.pHero} ${x.pHeroGrid}`}>
            <div className={x.pHeroText}>
              <p className={x.kicker}><span className={x.kickerLine} aria-hidden="true" />{v.label}</p>
              <h1 className={x.pTitle}>{v.title}</h1>
              <p className={x.pLede}>{v.lede}</p>
              <Actions onDark />
            </div>
            <InvestOrbit labels={t.startup.orbit} />
          </div>
        </Container>
      </section>

      <section className={x.block}>
        <Container>
          <SectionMark n="01" label={v.aboutTitle} />
          <div className={x.split2}>
            <h2 data-reveal>{v.aboutTitle}</h2>
            <div className={x.prose} data-reveal style={d(1)}>{v.about.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
        </Container>
      </section>

      <section className={x.block}>
        <Container>
          <SectionMark n="02" label={v.reasonsTitle} />
          <ol className={x.reasons}>
            {v.reasons.map((r, i) => (
              <li key={r.title} data-reveal style={d(i)}><h3>{r.title}</h3><p>{r.text}</p></li>
            ))}
          </ol>
        </Container>
      </section>

      <section className={x.block}>
        <Container>
          <SectionMark n="03" label={v.proofTitle} />
          <dl className={x.figures}>
            {t.hero.stats.map((f, i) => (
              <div key={f.label} data-reveal style={d(i)}><dt>{f.value}</dt><dd>{f.label}</dd></div>
            ))}
          </dl>
          <div style={{ marginTop: "var(--ak-space-10)" }} data-reveal>
            <Button href={href("work", locale)} variant="secondary" icon="arrow">{v.proofLink}</Button>
          </div>
        </Container>
      </section>

      <section className={x.block}>
        <Container>
          <SectionMark n="04" label={v.seekTitle} />
          <p className={x.statement} data-reveal>{v.seek}</p>
        </Container>
      </section>

      <section className={x.block}>
        <Container>
          <SectionMark n="05" label={v.stepsTitle} />
          <ol className={x.steps3}>
            {v.steps.map((st, i) => (
              <li key={st.title} data-reveal style={d(i)}><h3>{st.title}</h3><p>{st.text}</p></li>
            ))}
          </ol>
        </Container>
      </section>

      <section className={x.block}>
        <Container>
          <SectionMark n="06" label={v.foundersTitle} />
          <div style={{ marginTop: "clamp(1.5rem, 1rem + 2vw, 3rem)" }}><Founders locale={locale} /></div>
        </Container>
      </section>

      <section className={`${h.section} ${h.dark} ${h.contact} ${x.contactGlow}`} aria-labelledby="titulo-investir">
        <Container>
          <div className={h.cta}>
            <h2 id="titulo-investir" className={h.ctaTitle}>{v.closingTitle}</h2>
            <div className={h.ctaSide}>
              <p className={h.ctaText}>{v.closingText}</p>
              <Actions onDark />
            </div>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
