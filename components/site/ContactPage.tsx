import { Caption, Container } from "@/components/ui/primitives";
import { PageShell } from "./PageShell";
import { ContactForm } from "./ContactForm";
import { getDictionary } from "@/content/dictionary";
import { config, mailUrl } from "@/content/config";
import { href, type Locale } from "@/lib/i18n";
import s from "./pages.module.css";
import x from "./startup.module.css";

export function ContactPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const c = t.contact;
  const mail = mailUrl(t.contactCta.mailSubject);
  return (
    <PageShell locale={locale} altHref={href("contact", locale === "pt" ? "en" : "pt")} current="contact">
      <Container>
        <header className={s.pageHead}>
          <p className={x.kicker}><span className={x.kickerLine} aria-hidden="true" />{c.label}</p>
          <h1 className={s.pageTitle}>{c.title}</h1>
          <p className={s.pageLede}>{c.lede}</p>
        </header>
        <div className={s.contactGrid}>
          <div style={{ display: "grid", gap: "var(--ak-space-4)" }}>
            <Caption>{c.channels}</Caption>
            <div className={s.channels}>
              {config.calUrl && (
                <a className={s.channel} href={config.calUrl} target="_blank" rel="noopener">
                  <span><strong>{t.contactCta.schedule}</strong><span className={s.muted}>{config.calLabel}</span></span><span aria-hidden="true">↗</span>
                </a>
              )}
              <a className={s.channel} href={mail}>
                <span><strong>{c.email}</strong><span className={s.muted}>{config.email}</span></span><span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <ContactForm t={c} mailHref={mail} mailLabel={config.email} privacyHref={href("privacy", locale)} />
        </div>
      </Container>
    </PageShell>
  );
}
