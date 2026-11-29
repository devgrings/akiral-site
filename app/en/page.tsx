import { HomePage } from "@/components/site/HomePage";
import { getDictionary } from "@/content/dictionary";
import { organizationJsonLd, pageMeta } from "@/lib/seo";
import { routes } from "@/lib/i18n";

const t = getDictionary("en");
export const metadata = pageMeta({ locale: "en", title: t.meta.homeTitle, description: t.meta.homeDescription, paths: routes.home });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd("en")) }} />
      <HomePage locale="en" />
    </>
  );
}
