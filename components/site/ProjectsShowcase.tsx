"use client";
import { useEffect, useState } from "react";
import { Tabs } from "@/components/ui/Tabs";
import { Badge, Button } from "@/components/ui/primitives";
import { BrowserFrame, PhoneFrame } from "@/components/ui/system";
import { hostOf, type Case } from "@/content/cases";
import { caseHref, type Locale } from "@/lib/i18n";
import s from "./home.module.css";

type Labels = { tabsLabel: string; client: string; product: string; caseStudy: string; live: string };

/** Vitrine de projetos em abas. Aceita ?projeto=slug para uso em reuniões (J4). */
export function ProjectsShowcase({ cases, locale, labels }: { cases: Case[]; locale: Locale; labels: Labels }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("projeto");
    const i = cases.findIndex((c) => c.slug === slug);
    if (i >= 0) setIndex(i);
  }, [cases]);

  const select = (i: number) => {
    setIndex(i);
    const url = new URL(window.location.href);
    url.searchParams.set("projeto", cases[i].slug);
    window.history.replaceState(null, "", url);
  };

  return (
    <Tabs
      label={labels.tabsLabel}
      onDark
      index={index}
      onIndexChange={select}
      items={cases.map((c, i) => ({
        id: c.slug,
        label: c.name,
        content: (
          <div className={s.showcase}>
            <div className={s.devices}>
              <BrowserFrame url={hostOf(c.url)} src={c.images.desktop} alt={`${c.name} — ${c.summary[locale]}`} width={2880} height={1800} priority={i === 0} />
              <div className={s.phoneSlot}><PhoneFrame src={c.images.mobile} alt={`${c.name} — ${locale === "pt" ? "versão para celular" : "mobile version"}`} width={1000} height={2166} /></div>
            </div>
            <div className={s.info}>
              <p className={s.infoMeta}>
                <Badge>{c.kind === "client" ? labels.client : labels.product}</Badge>
                <span>{c.segment[locale]}{c.location ? ` · ${c.location}` : ""}</span>
              </p>
              <h3 className={s.infoTitle}>{c.name}</h3>
              <p className={s.infoText}>{c.summary[locale]}</p>
              <ul className={s.chips}>{c.highlights.map((h) => <li key={h.pt}>{h[locale]}</li>)}</ul>
              <div className={s.infoActions}>
                <Button href={caseHref(c.slug, locale)} onDark>{labels.caseStudy}</Button>
                <Button href={c.url} variant="secondary" onDark external>{labels.live} ↗</Button>
              </div>
            </div>
          </div>
        ),
      }))}
    />
  );
}
