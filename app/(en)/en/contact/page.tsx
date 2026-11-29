import { ContactPage } from "@/components/site/ContactPage";
import { getDictionary } from "@/content/dictionary";
import { pageMeta } from "@/lib/seo";
import { routes } from "@/lib/i18n";

const t = getDictionary("en");
export const metadata = pageMeta({ locale: "en", title: t.meta.contactTitle, description: t.meta.contactDescription, paths: routes.contact });

export default function Page() {
  return <ContactPage locale="en" />;
}