import { HomePage } from "@/components/site/HomePage";
import { getDictionary } from "@/content/dictionary";
import { homeJsonLd, pageMeta } from "@/lib/seo";
import { routes } from "@/lib/i18n";

const t = getDictionary("pt");
export const metadata = pageMeta({ locale: "pt", title: t.meta.homeTitle, description: t.meta.homeDescription, paths: routes.home });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd("pt")) }} />
      <HomePage locale="pt" />
    </>
  );
}
