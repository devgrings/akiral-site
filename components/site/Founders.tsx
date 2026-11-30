import Image from "next/image";
import { config } from "@/content/config";
import { getDictionary } from "@/content/dictionary";
import type { Locale } from "@/lib/i18n";
import s from "./pages.module.css";

const initials = (name: string) => {
  const parts = name.split(" ").filter(Boolean);
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

/** Fundadores (Sobre e Investir). Sem foto, mostra as iniciais; sem LinkedIn, não mostra o link. */
export function Founders({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <ul className={s.people}>
      {config.people.map((p) => (
        <li key={p.name} className={s.person}>
          {p.photo ? (
            <Image src={p.photo} alt={p.name} width={440} height={550} />
          ) : (
            <span className={s.avatar} aria-hidden="true">{initials(p.name)}</span>
          )}
          <div>
            <h3>{p.name}</h3>
            <p className={s.muted}>{p.role[locale]}</p>
            {p.linkedin && (
              <a className={s.personLink} href={p.linkedin} target="_blank" rel="noopener me" aria-label={`${t.founders.linkedin}: ${p.name}`}>
                {t.founders.linkedin}
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
