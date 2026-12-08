import Image from "next/image";
import type { CSSProperties } from "react";
import { config } from "@/content/config";
import { getDictionary } from "@/content/dictionary";
import type { Locale } from "@/lib/i18n";
import x from "./startup.module.css";

const initials = (name: string) => {
  const parts = name.split(" ").filter(Boolean);
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

/** Fundadores (Sobre e Investir): monograma ou foto, cargo e link para o LinkedIn de cada um. */
export function Founders({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <ul className={x.founders}>
      {config.people.map((p, i) => (
        <li key={p.name} className={x.founder} data-reveal style={{ "--d": i } as CSSProperties}>
          {p.photo ? (
            <Image className={x.mono} src={p.photo} alt={p.name} width={192} height={192} />
          ) : (
            <span className={x.mono} aria-hidden="true">{initials(p.name)}</span>
          )}
          <div className={x.founderInfo}>
            <h3>{p.name}</h3>
            <p>{p.role[locale]}</p>
            {p.linkedin && (
              <a className={x.founderLink} href={p.linkedin} target="_blank" rel="noopener me" aria-label={`${t.founders.linkedin}: ${p.name}`}>
                {t.founders.linkedin}
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
