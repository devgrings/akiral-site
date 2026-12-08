import type { Metadata } from "next";
import { Button, Caption, Container } from "@/components/ui/primitives";
import { PageShell } from "@/components/site/PageShell";
import { getDictionary } from "@/content/dictionary";
import { href } from "@/lib/i18n";
import { RootDocument, rootMetadata } from "./_root/RootDocument";
import s from "@/components/site/pages.module.css";

// rootMetadata traz o metadataBase: sem ele, a imagem social do 404 saía com http://localhost:3000 (auditoria de SEO)
export const metadata: Metadata = { ...rootMetadata, title: "404 — Akiral", robots: { index: false } };

/** 404 global (há dois layouts raiz). Português com atalho para o inglês. */
export default function GlobalNotFound() {
  const t = getDictionary("pt");
  return (
    <RootDocument lang="pt-BR">
      <PageShell locale="pt" altHref={href("home", "en")}>
        <Container>
          <header className={s.pageHead} style={{ paddingBottom: "var(--ak-space-section)" }}>
            <Caption>404</Caption>
            <h1 className={s.pageTitle}>{t.notFound.title}</h1>
            <p className={s.pageLede}>{t.notFound.text}</p>
            <div className={s.actions}>
              <Button href={href("home", "pt")}>{t.notFound.home}</Button>
              <Button href={href("work", "pt")} variant="secondary">{t.nav.work}</Button>
            </div>
            <p className={s.muted} lang="en">Page not found — <a href={href("home", "en")}>English home page</a></p>
          </header>
        </Container>
      </PageShell>
    </RootDocument>
  );
}
