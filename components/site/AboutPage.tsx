import Image from "next/image";
import { Caption, Container, Em, TextLink } from "@/components/ui/primitives";
import { PageShell } from "./PageShell";
import { ContactBand } from "./HomePage";
import { getDictionary } from "@/content/dictionary";
import { config } from "@/content/config";
import { href, type Locale } from "@/lib/i18n";
import s from "./pages.module.css";

export function AboutPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const a = t.about;
  const base = href("home", locale) === "/" ? "" : href("home", locale);
  return (
    <PageShell locale={locale} altHref={href("about", locale === "pt" ? "en" : "pt")} current="about">
      <Container>
        <header className={s.pageHead}>
          <Caption>{a.label}</Caption>
          <h1 className={s.pageTitle}>{a.titleStart}<Em>{a.titleEm}</Em></h1>
          <p className={s.pageLede}>{a.lede}</p>
        </header>
      </Container>

      <section className={s.section}>
        <Container>
          <div className={s.blocks}>
            {a.blocks.map((b) => (<div key={b.title} className={s.block}><Caption>{b.title}</Caption><p>{b.text}</p></div>))}
          </div>
        </Container>
      </section>

      <section className={s.section}>
        <Container>
          <div className={s.split}>
            <div className={s.splitLabel}><Caption>{a.principlesTitle}</Caption></div>
            <div className={s.splitBody}><ul className={s.principles}>{a.principles.map((p) => <li key={p}>{p}</li>)}</ul></div>
          </div>
        </Container>
      </section>

      {config.people.length > 0 && (
        <section className={s.section}>
          <Container>
            <div className={s.split}>
              <div className={s.splitLabel}><Caption>{a.peopleTitle}</Caption></div>
              <div className={s.splitBody}>
                <div className={s.people}>
                  {config.people.map((p) => (
                    <figure key={p.name} className={s.person}>
                      <Image src={p.photo} alt={p.name} width={440} height={550} />
                      <figcaption><h3>{p.name}</h3><p className={s.muted}>{p.role[locale]}</p></figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      <section className={s.section}>
        <Container>
          <div className={s.split}>
            <div className={s.splitLabel}><Caption>{a.howTitle}</Caption></div>
            <div className={s.splitBody}><p className={s.prose}>{a.howText}</p><TextLink href={`${base}/#abordagem`}>{a.howLink} →</TextLink></div>
          </div>
        </Container>
      </section>

      <ContactBand locale={locale} />
    </PageShell>
  );
}
