"use client";
import { useEffect, useState } from "react";
import { Button, Container } from "@/components/ui/primitives";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import type { Dictionary } from "@/content/dictionary";
import { href, homeAnchor, type Locale } from "@/lib/i18n";
import { config, mailUrl, talkLink } from "@/content/config";
import s from "./layout.module.css";

export function SiteHeader({ locale, nav, mailSubject, altHref, current }: { locale: Locale; nav: Dictionary["nav"]; mailSubject: string; altHref: string; current?: "work" | "about" | "contact" | "invest" }) {
  const [open, setOpen] = useState(false);
  const t = { nav };
  const home = href("home", locale);
  const talk = talkLink(locale);
  const links = [
    { key: "work", label: t.nav.work, to: href("work", locale) },
    { key: "capabilities", label: t.nav.capabilities, to: homeAnchor("competencias", locale) },
    { key: "approach", label: t.nav.approach, to: homeAnchor("abordagem", locale) },
    { key: "about", label: t.nav.about, to: href("about", locale) },
    { key: "invest", label: t.nav.invest, to: href("invest", locale) },
  ];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={s.header}>
      <span className={s.progress} aria-hidden="true" />
      <Container>
        <div className={s.bar}>
          <Logo href={home} />
          <nav className={s.nav} aria-label={locale === "pt" ? "Principal" : "Main"}>
            {links.map((l) => (
              <a key={l.key} href={l.to} aria-current={current === l.key ? "page" : undefined}>{l.label}</a>
            ))}
          </nav>
          <div className={s.actions}>
            <ThemeToggle toDark={t.nav.toDark} toLight={t.nav.toLight} />
            <a className={s.lang} href={altHref} hrefLang={locale === "pt" ? "en" : "pt-BR"} aria-label={`${t.nav.switchTo} — ${t.nav.switchLabel}`}>{t.nav.switchTo}</a>
            <span className={s.ctaDesktop}><Button href={talk.href} external={talk.external} size="sm">{t.nav.cta}</Button></span>
            <button className={s.menuBtn} aria-expanded={open} aria-controls="menu-movel" onClick={() => setOpen((v) => !v)}>
              {open ? t.nav.close : t.nav.menu}
            </button>
          </div>
        </div>
        <div id="menu-movel" className={s.panel} hidden={!open}>
          <ul>
            {links.map((l) => <li key={l.key}><a href={l.to} onClick={() => setOpen(false)}>{l.label}</a></li>)}
          </ul>
          <div className={s.panelActions}>
            <Button href={talk.href} external={talk.external}>{t.nav.cta}</Button>
            <Button href={mailUrl(mailSubject)} variant="secondary">{config.email}</Button>
          </div>
        </div>
      </Container>
    </header>
  );
}
