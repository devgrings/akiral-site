import Image from "next/image";
import type { CSSProperties } from "react";
import { SampleNote } from "@/components/ui/system";
import { SpotlightCard } from "./fx/SpotlightCard";
import { stackOf, type Case } from "@/content/cases";
import { caseHref, type Locale } from "@/lib/i18n";
import x from "./startup.module.css";

type Labels = { client: string; product: string; caseStudy: string; sample: string };

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/**
 * Portfólio em bento: o produto próprio ocupa a linha inteira (texto + notebook e celular),
 * os projetos de clientes vêm em colunas. Cartões escuros com luz que segue o mouse.
 */
export function ProjectsGrid({ cases, locale, labels }: { cases: Case[]; locale: Locale; labels: Labels }) {
  const ordered = [...cases].sort((a, b) => (a.kind === b.kind ? 0 : a.kind === "product" ? -1 : 1));
  return (
    <ul className={x.bento}>
      {ordered.map((c, i) => {
        const product = c.kind === "product";
        const stack = stackOf(c, locale).slice(0, 4);
        return (
          <li key={c.slug} className={product ? x.bentoFeature : x.bentoItem} data-reveal style={{ "--d": i } as CSSProperties}>
            <SpotlightCard href={caseHref(c.slug, locale)} className={`${x.pcard} ${product ? x.pcardFeature : ""}`}>
              <span className={x.pGlow} aria-hidden="true" />
              <div className={x.pBody}>
                <div className={x.pTop}>
                  <span className={x.pIdx}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={`${x.pBadge} ${product ? x.pBadgeHot : ""}`}>{product ? labels.product : labels.client}</span>
                </div>
                <span className={x.pSeg}>{c.segment[locale]}{c.location ? ` · ${c.location[locale]}` : ""}</span>
                <h3 className={x.pName}>{c.name[locale]}</h3>
                <p className={x.pText}>{c.summary[locale]}</p>
                {product && (
                  <ul className={x.pHigh}>{c.highlights.map((h) => <li key={h.pt}>{h[locale]}</li>)}</ul>
                )}
                <div className={x.pFoot}>
                  <ul className={x.pTags}>{stack.map((t) => <li key={t}>{t}</li>)}</ul>
                  <span className={x.pGo}><span>{labels.caseStudy}</span><Arrow /></span>
                </div>
              </div>
              <div className={x.pMedia}>
                <div className={x.pScreen}>
                  <span className={x.pBar} aria-hidden="true"><i /><i /><i /></span>
                  <Image src={c.images.desktop} alt={`${c.name[locale]}: ${c.summary[locale]}`} width={2880} height={1800} sizes={product ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 900px) 100vw, 33vw"} priority={i < 2} />
                </div>
                {product && (
                  <div className={x.pPhone}>
                    <Image src={c.images.mobile} alt="" width={1000} height={2166} sizes="160px" />
                  </div>
                )}
                {c.sampleData && <SampleNote>{labels.sample}</SampleNote>}
              </div>
            </SpotlightCard>
          </li>
        );
      })}
    </ul>
  );
}
