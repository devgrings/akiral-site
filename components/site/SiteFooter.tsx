import { Container } from "@/components/ui/primitives";
import { ApiceMark } from "./Logo";
import type { Dictionary } from "@/content/dictionary";
import { config, whatsappUrl } from "@/content/config";
import { href, homeAnchor, type Locale } from "@/lib/i18n";
import s from "./layout.module.css";

export function SiteFooter({ locale, t, altHref }: { locale: Locale; t: Dictionary; altHref: string }) {
  const home = href("home", locale);
  return (
    <footer className={s.footer}>
      <Container>
        <div className={s.footGrid}>
          <div className={s.footBrand}>
            <a href={home} style={{ display: "inline-flex", alignItems: "center", gap: 9, fontWeight: 600, fontSize: 21, letterSpacing: "-0.045em" }}>
              <ApiceMark /> akiral
            </a>
            <p>{t.descriptor}</p>
          </div>
          <div>
            <p className={s.footTitle}>Akiral</p>
            <ul className={s.footList}>
              <li><a href={href("work", locale)}>{t.nav.work}</a></li>
              <li><a href={homeAnchor("competencias", locale)}>{t.nav.capabilities}</a></li>
              <li><a href={homeAnchor("abordagem", locale)}>{t.nav.approach}</a></li>
              <li><a href={href("about", locale)}>{t.nav.about}</a></li>
              <li><a href={href("invest", locale)}>{t.nav.invest}</a></li>
            </ul>
          </div>
          <div>
            <p className={s.footTitle}>{t.contact.channels}</p>
            <ul className={s.footList}>
              <li><a href={whatsappUrl(t.contactCta.waMessage)} target="_blank" rel="noopener">WhatsApp {config.whatsapp.display}</a></li>
              {config.email && <li><a href={`mailto:${config.email}`}>{config.email}</a></li>}
              {config.calUrl && <li><a href={config.calUrl} target="_blank" rel="noopener">{t.contactCta.schedule}</a></li>}
              <li><a href={href("contact", locale)}>{t.contact.label}</a></li>
            </ul>
          </div>
          <div>
            <p className={s.footTitle}>{t.footer.language}</p>
            <ul className={s.footList}>
              <li><a href={altHref} hrefLang={locale === "pt" ? "en" : "pt-BR"}>{t.nav.switchLabel}</a></li>
              <li><a href={href("privacy", locale)}>{t.footer.privacy}</a></li>
            </ul>
          </div>
        </div>
        <div className={s.footBottom}>
          <span>© {new Date().getFullYear()} Akiral. {t.footer.rights}</span>
          {config.legal && <span>{config.legal.company} · CNPJ {config.legal.cnpj} · {config.legal.city}</span>}
        </div>
      </Container>
    </footer>
  );
}
