import { Caption, Container, Em } from "@/components/ui/primitives";
import { PageShell } from "./PageShell";
import { ContactForm } from "./ContactForm";
import { getDictionary } from "@/content/dictionary";
import { config, whatsappUrl } from "@/content/config";
import { href, type Locale } from "@/lib/i18n";
import s from "./pages.module.css";

export function ContactPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const c = t.contact;
  const wa = whatsappUrl(t.contactCta.waMessage);
  return (
    <PageShell locale={locale} altHref={href("contact", locale === "pt" ? "en" : "pt")} current="contact">
      <Container>
        <header className={s.pageHead}>
          <Caption>{c.label}</Caption>
          <h1 className={s.pageTitle}>{c.titleStart}<Em>{c.titleEm}</Em></h1>
          <p className={s.pageLede}>{c.lede}</p>
        </header>
        <div className={s.contactGrid}>
          <div style={{ display: "grid", gap: "var(--ak-space-4)" }}>
            <Caption>{c.channels}</Caption>
            <div className={s.channels}>
              <a className={s.channel} href={wa} target="_blank" rel="noopener">
                <span><strong>WhatsApp</strong><span className={s.muted}>{config.whatsapp.display}</span></span><span aria-hidden="true">↗</span>
              </a>
              {config.email && (
                <a className={s.channel} href={`mailto:${config.email}`}>
                  <span><strong>{c.email}</strong><span className={s.muted}>{config.email}</span></span><span aria-hidden="true">→</span>
                </a>
              )}
              {config.calUrl && (
                <a className={s.channel} href={config.calUrl} target="_blank" rel="noopener">
                  <span><strong>{t.contactCta.schedule}</strong><span className={s.muted}>Cal.com</span></span><span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
          <ContactForm t={c} whatsappHref={wa} privacyHref={href("privacy", locale)} />
        </div>
      </Container>
    </PageShell>
  );
}
