import { Button, Caption, Container } from "@/components/ui/primitives";
import { PageShell } from "@/components/site/PageShell";
import { getDictionary } from "@/content/dictionary";
import { href } from "@/lib/i18n";
import s from "@/components/site/pages.module.css";

export default function NotFound() {
  const t = getDictionary("pt");
  return (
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
  );
}
