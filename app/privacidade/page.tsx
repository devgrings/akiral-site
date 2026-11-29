import { PrivacyPage } from "@/components/site/PrivacyPage";
import { getDictionary } from "@/content/dictionary";
import { pageMeta } from "@/lib/seo";
import { routes } from "@/lib/i18n";

const t = getDictionary("pt");
export const metadata = pageMeta({ locale: "pt", title: t.meta.privacyTitle, description: t.meta.privacyDescription, paths: routes.privacy });

export default function Page() {
  return <PrivacyPage locale="pt" />;
}