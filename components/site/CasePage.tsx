import { Button, Caption, Container } from "@/components/ui/primitives";
import { BrowserFrame, PhoneFrame } from "@/components/ui/system";
import { PageShell } from "./PageShell";
import { ContactBand } from "./HomePage";
import { getDictionary } from "@/content/dictionary";
import { cases, stackOf, type Case } from "@/content/cases";
import { talkLink } from "@/content/config";
import { caseHref, href, type Locale } from "@/lib/i18n";
import s from "./pages.module.css";

export function CasePage({ c, locale }: { c: Case; locale: Locale }) {
  const t = getDictionary(locale);
  const idx = cases.findIndex((x) => x.slug === c.slug);
  const next = cases[(idx + 1) % cases.length];
  const other = locale === "pt" ? "en" : "pt";
  const name = c.name[locale];
  const stack = stackOf(c, locale);
  const talk = talkLink(locale);

  return (
    <PageShell locale={locale} altHref={caseHref(c.slug, other)} current="work">
      <Container>
        <header className={s.caseHead}>
          <div style={{ display: "grid", gap: "var(--ak-space-5)" }}>
            <a className={s.back} href={href("work", locale)}><span aria-hidden="true">←</span>{t.case.back}</a>
            <Caption>{c.kind === "client" ? t.case.client : t.case.product}</Caption>
            <h1 className={s.pageTitle}>{name}</h1>
            <p className={s.pageLede}>{c.summary[locale]}</p>
            <div className={s.actions}>
              <Button href={talk.href} external={talk.external}>{t.nav.cta}</Button>
              {c.site
                ? <Button href={c.site} variant="secondary" external>{`${t.case.visit} ${name}`}</Button>
                : <Button href={caseHref(next.slug, locale)} variant="secondary">{t.case.next}</Button>}
            </div>
          </div>
          <dl className={s.facts}>
            <div><dt>{t.case.type}</dt><dd>{c.kind === "client" ? t.case.client : t.case.product}</dd></div>
            <div><dt>{t.case.segment}</dt><dd>{c.segment[locale]}</dd></div>
            {c.location && <div><dt>{t.case.location}</dt><dd>{c.location[locale]}</dd></div>}
            <div><dt>{t.case.stack}</dt><dd>{stack.join(" · ")}</dd></div>
          </dl>
        </header>

        <div className={s.stage}>
          <BrowserFrame src={c.images.desktop} alt={`${name}: ${c.summary[locale]}`} width={2880} height={1800} priority note={c.sampleData ? t.case.sample : undefined} />
          <div className={s.stagePhone}><PhoneFrame src={c.images.mobile} alt={`${name}: ${t.case.mobile}`} width={1000} height={2166} /></div>
        </div>
        {c.sampleData && <p className={s.sampleNote}>{t.case.sampleNote}</p>}
      </Container>

      {c.gallery?.map((g) => (
        <section key={g.src} className={s.section} style={{ marginTop: "var(--ak-space-16)" }}>
          <Container>
            <figure className={s.galleryShot}>
              <BrowserFrame src={g.src} alt={`${name}: ${g.caption[locale]}`} width={2880} height={1800} note={c.sampleData ? t.case.sample : undefined} />
              <figcaption><Caption as="span">{g.caption[locale]}</Caption></figcaption>
            </figure>
          </Container>
        </section>
      ))}

      <section className={s.section} style={{ marginTop: "var(--ak-space-16)" }}>
        <Container>
          <div className={s.split}>
            <div className={s.splitLabel}><Caption as="h2">{t.case.context}</Caption></div>
            <div className={s.splitBody}><p className={s.prose}>{c.context[locale]}</p></div>
          </div>
        </Container>
      </section>

      <section className={s.section}>
        <Container>
          <div className={s.split}>
            <div className={s.splitLabel}><Caption as="h2">{t.case.built}</Caption></div>
            <div className={s.splitBody}>
              <div className={s.builtGrid}>
                {c.built.map((b) => (
                  <div key={b.title.pt} className={s.builtItem}><h3>{b.title[locale]}</h3><p className={s.muted}>{b.text[locale]}</p></div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={s.section}>
        <Container>
          <div className={s.split}>
            <div className={s.splitLabel}><Caption as="h2">{t.case.how}</Caption></div>
            <div className={s.splitBody}>
              <h3 className={s.h2}>{c.flow.title[locale]}</h3>
              <ol className={s.flow}>
                {c.flow.steps.map((st, i) => (
                  <li key={st.pt}>
                    <span className={s.flowStep}><b>{String(i + 1).padStart(2, "0")}</b>{st[locale]}</span>
                    {i < c.flow.steps.length - 1 && <span className={s.flowArrow} aria-hidden="true">→</span>}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      <section className={s.section}>
        <Container>
          <div className={s.split}>
            <div className={s.splitLabel}><Caption as="h2">{t.case.stack}</Caption></div>
            <div className={s.splitBody}><ul className={s.stackList}>{stack.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
        </Container>
      </section>

      <section className={s.section}>
        <Container>
          <div className={s.next}>
            <div><Caption as="h2">{t.case.next}</Caption><a className={s.nextName} href={caseHref(next.slug, locale)}>{next.name[locale]}</a></div>
            <Button href={caseHref(next.slug, locale)} variant="secondary">{t.case.next}</Button>
          </div>
        </Container>
      </section>

      <ContactBand locale={locale} />
    </PageShell>
  );
}
