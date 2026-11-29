import { WorkPage } from "@/components/site/WorkPage";
import { getDictionary } from "@/content/dictionary";
import { pageMeta } from "@/lib/seo";
import { routes } from "@/lib/i18n";

const t = getDictionary("en");
export const metadata = pageMeta({ locale: "en", title: t.meta.workTitle, description: t.meta.workDescription, paths: routes.work });

export default function Page() {
  return <WorkPage locale="en" />;
}
