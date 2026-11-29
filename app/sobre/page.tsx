import { AboutPage } from "@/components/site/AboutPage";
import { getDictionary } from "@/content/dictionary";
import { pageMeta } from "@/lib/seo";
import { routes } from "@/lib/i18n";

const t = getDictionary("pt");
export const metadata = pageMeta({ locale: "pt", title: t.meta.aboutTitle, description: t.meta.aboutDescription, paths: routes.about });

export default function Page() {
  return <AboutPage locale="pt" />;
}