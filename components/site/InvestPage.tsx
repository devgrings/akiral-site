import type { ReactNode } from "react";
import { Button, Caption, Container, TextLink } from "@/components/ui/primitives";
import { BrowserFrame, PhoneFrame } from "@/components/ui/system";
import { PageShell } from "./PageShell";
import { Founders } from "./Founders";
import { getDictionary } from "@/content/dictionary";
import { getCase } from "@/content/cases";
import { config, whatsappUrl } from "@/content/config";
import { caseHref, href, type Locale } from "@/lib/i18n";
import s from "./pages.module.css";
import h from "./home.module.css";

/** Página para investidores (P17): proposta, produto, estágio sem números inventados e fundadores. */
export function InvestPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const v = t.invest;
  const product = getCase("discaai")!;
  const wa = whatsappUrl(v.waMessage);

  const Actions = ({ onDark = false }: { onDark?: boolean }) => (
    <div className={s.actions}>
      {config.calUrl && <Button href={config.calUrl} external onDark={onDark}>{v.schedule}</Button>}
      <Button href={wa} variant="secondary" external onDark={onDark}>{v.whatsapp}</Button>
    </div>
  );

  const Row = ({ title, children }: { title: string; children: ReactNode }) => (
    <section className={s.section}>
      <Container>
        <div className={s.split}>
          <div className={s.splitLabel}><Caption as="h2">{title}</Caption></div>
          <div className={s.splitBody}>{children}</div>
        </div>
      </Container>
    </section>
  );

  return (
    <PageShell locale={locale} altHref={href("invest", locale === "pt" ? "en" : "pt")} current="invest">
      <Container>
        <header className={s.pageHead}>
          <Caption>{v.label}</Caption>
          <h1 className={s.pageTitle}>{v.title}</h1>
          <p className={s.pageLede}>{v.lede}</p>
          <Actions />
        </header>
        <div className={s.stage}>
          <BrowserFrame src={product.images.desktop} alt={`${product.name[locale]}: ${product.summary[locale]}`} width={2880} height={1800} priority note={product.sampleData ? t.case.sample : undefined} />
          <div className={s.stagePhone}><PhoneFrame src={product.images.mobile} alt={`${product.name[locale]}: ${t.case.mobile}`} width={1000} height={2166} /></div>
        </div>
        {product.sampleData && <p className={s.sampleNote}>{t.case.sampleNote}</p>}
      </Container>

      <div style={{ marginTop: "var(--ak-space-16)" }}>
        <Row title={v.problemTitle}><p className={s.prose}>{v.problem}</p></Row>
      </div>
      <Row title={v.solutionTitle}>
        <p className={s.prose}>{v.solution}</p>
        <ol className={s.flow}>
          {v.steps.map((st, i) => (
            <li key={st}>
              <span className={s.flowStep}><b>{String(i + 1).padStart(2, "0")}</b>{st}</span>
              {i < v.steps.length - 1 && <span className={s.flowArrow} aria-hidden="true">→</span>}
            </li>
          ))}
        </ol>
        <div className={s.links}>
          <TextLink href={caseHref(product.slug, locale)}>{v.solutionLink}</TextLink>
          {product.site && <TextLink href={product.site} external>{`${t.case.visit} ${product.name[locale]}`}</TextLink>}
        </div>
      </Row>
      <Row title={v.marketTitle}><p className={s.prose}>{v.market}</p></Row>
      <Row title={v.whyTitle}>
        <p className={s.prose}>{v.why}</p>
        <TextLink href={href("work", locale)}>{v.whyLink}</TextLink>
      </Row>
      <Row title={v.stageTitle}>
        <dl className={s.stageList}>
          {v.stage.map((x) => <div key={x.label}><dt>{x.label}</dt><dd>{x.text}</dd></div>)}
        </dl>
      </Row>
      <Row title={v.foundersTitle}><Founders locale={locale} /></Row>

      <section className={`${h.section} ${h.dark}`} aria-labelledby="titulo-investir">
        <Container>
          <div className={h.cta}>
            <h2 id="titulo-investir" className={h.ctaTitle}>{v.closingTitle}</h2>
            <div className={h.ctaSide}>
              <p className={h.ctaText}>{v.closingText}</p>
              <Actions onDark />
            </div>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
