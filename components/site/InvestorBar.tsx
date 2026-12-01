import { href, type Locale } from "@/lib/i18n";
import s from "./investor-bar.module.css";

/**
 * Barrinha entre o cabeçalho e a capa: a Aki espiando e chamando investidores.
 * No desktop o convite é o link "Bora conversar?"; no celular vira um quadradinho com seta, para caber numa linha.
 */
export function InvestorBar({ locale }: { locale: Locale }) {
  const pt = locale === "pt";
  const cta = pt ? "Bora conversar?" : "Let’s talk?";

  return (
    <div className={s.bar}>
      <svg className={s.fox} viewBox="8 17 52 54" aria-hidden="true">
        <path d="M15 44 13 21c0-3 3-4 5-2l13 13Zm38 0 2-23c0-3-3-4-5-2L37 32Z" fill="#f07229" />
        <path d="m18 38-1-12 9 8Zm32 0 1-12-9 8Z" fill="#8a3a1c" />
        <path d="M12 54c0-14 10-23 22-23s22 9 22 23c0 10-10 16-22 16S12 64 12 54Z" fill="#f07229" />
        <path d="M8 57c2 1 4 0 5-1 4-5 12-6 17-1l4 5 4-5c5-5 13-4 17 1 1 1 3 2 5 1-1 8-10 13-21 13h-10C18 70 9 65 8 57Z" fill="#fff4e6" />
        <ellipse cx="24" cy="50" rx="2.8" ry="3.4" fill="#3a241d" />
        <ellipse cx="44" cy="50" rx="2.8" ry="3.4" fill="#3a241d" />
        <path d="M31.5 58.5c0-1 1-1.5 2.5-1.5s2.5.5 2.5 1.5-1.3 2-2.5 2-2.5-1-2.5-2Z" fill="#3a241d" />
      </svg>
      <span>{pt ? <>Psiu, a Aki está procurando <strong>investidores</strong>.</> : <>Psst, Aki is looking for <strong>investors</strong>.</>}</span>
      <a className={s.link} href={href("invest", locale)} aria-label={cta}>
        <span className={s.linkText}>{cta}</span>
        <svg className={s.arrow} viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  );
}
