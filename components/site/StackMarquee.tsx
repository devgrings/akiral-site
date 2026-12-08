import { cases, stackOf } from "@/content/cases";
import type { Locale } from "@/lib/i18n";
import x from "./startup.module.css";

/** Faixa contínua com as tecnologias usadas nos projetos (tiradas de content/cases.ts). */
export function StackMarquee({ locale }: { locale: Locale }) {
  const items = Array.from(new Set(["Next.js", "React", ...cases.flatMap((c) => stackOf(c, locale))]));
  const row = (hidden?: boolean) => (
    <ul className={x.marqueeRow} aria-hidden={hidden || undefined}>
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
  return (
    <div className={x.marquee}>
      <div className={x.marqueeTrack}>{row()}{row(true)}</div>
    </div>
  );
}
