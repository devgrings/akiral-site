import Image from "next/image";
import { SampleNote } from "@/components/ui/system";
import type { Case } from "@/content/cases";
import { caseHref, type Locale } from "@/lib/i18n";
import s from "./home.module.css";

type Labels = { client: string; product: string; caseStudy: string; sample: string };

/** Vitrine de projetos: todos os cards visíveis, com o mesmo tamanho. A ordem vem de content/cases.ts. */
export function ProjectsGrid({ cases, locale, labels }: { cases: Case[]; locale: Locale; labels: Labels }) {
  return (
    <ul className={s.projGrid}>
      {cases.map((c, i) => (
        <li key={c.slug}>
          <a href={caseHref(c.slug, locale)} className={s.cap}>
            <div className={s.capMedia}>
              <Image src={c.images.desktop} alt={`${c.name[locale]}: ${c.summary[locale]}`} width={2880} height={1800} sizes="(max-width: 900px) 100vw, 50vw" priority={i < 2} />
              {c.sampleData && <SampleNote>{labels.sample}</SampleNote>}
            </div>
            <div className={s.capBody}>
              <span className={s.capKicker}>{c.kind === "client" ? labels.client : labels.product} · {c.segment[locale]}</span>
              <h3 className={s.capTitle}>{c.name[locale]}</h3>
              <p className={s.capText}>{c.summary[locale]}</p>
              <span className={s.capMore}>{labels.caseStudy}</span>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
