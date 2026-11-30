import { InvestPage } from "@/components/site/InvestPage";
import { getDictionary } from "@/content/dictionary";
import { pageMeta } from "@/lib/seo";
import { routes } from "@/lib/i18n";

const t = getDictionary("pt");
export const metadata = pageMeta({ locale: "pt", title: t.meta.investTitle, description: t.meta.investDescription, paths: routes.invest });

export default function Page() {
  return <InvestPage locale="pt" />;
}
