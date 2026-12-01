import { config } from "@/content/config";
import { getDictionary } from "@/content/dictionary";
import { cases, stackOf } from "@/content/cases";
import { caseHref, routes } from "@/lib/i18n";

/**
 * /llms.txt (P18): resumo em Markdown para assistentes de IA (formato llmstxt.org),
 * gerado a partir do mesmo conteúdo do site para nunca ficar desatualizado.
 */
export const dynamic = "force-static";

const abs = (p: string) => `${config.url}${p === "/" ? "" : p}`;

export function GET() {
  const pt = getDictionary("pt");
  const en = getDictionary("en");
  const lines: string[] = [];
  const push = (...l: string[]) => lines.push(...l);

  push(
    "# Akiral",
    "",
    `> ${pt.meta.homeDescription}`,
    "",
    `${pt.hero.title} ${pt.hero.lede}`,
    "",
    ...pt.hero.facts.map((f) => `- ${f.label}: ${f.text}`),
    "",
    "## Produto",
    "",
  );
  const product = cases.find((c) => c.kind === "product")!;
  push(
    `- [${product.name.pt}](${abs(caseHref(product.slug, "pt"))}): ${product.summary.pt} ${product.context.pt}`,
    `  - Tecnologia: ${stackOf(product, "pt").join(", ")}`,
    ...(product.site ? [`  - Site do produto: ${product.site}`] : []),
    ...(product.sampleData ? ["  - As telas mostradas no site usam dados de exemplo, não resultados de clientes."] : []),
    "",
    "## Projetos de clientes (nomes em sigilo)",
    "",
    ...cases.filter((c) => c.kind === "client").map((c) => `- [${c.name.pt}](${abs(caseHref(c.slug, "pt"))}): ${c.summary.pt} Segmento: ${c.segment.pt}.`),
    "",
    "## Como trabalhamos",
    "",
    ...pt.approach.phases.map((p, i) => `${i + 1}. ${p.name} (${p.steps}): ${p.text}`),
    "",
    "## Perguntas frequentes",
    "",
    ...pt.faq.items.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Fundadores",
    "",
    ...config.people.map((p) => `- ${p.name}, ${p.role.pt}${p.linkedin ? ` (${p.linkedin})` : ""}`),
    "",
    "## Investidores e contato",
    "",
    `- [Investir na Akiral](${abs(routes.invest.pt)}): ${pt.meta.investDescription}`,
    ...(config.calUrl ? [`- Agendar conversa: ${config.calUrl}`] : []),
    `- E-mail (contato e suporte): ${config.email}`,
    `- [Contato](${abs(routes.contact.pt)})`,
    "",
    "## Páginas",
    "",
    `- [Início](${abs(routes.home.pt)})`,
    `- [Projetos](${abs(routes.work.pt)})`,
    `- [Sobre](${abs(routes.about.pt)})`,
    `- [Investir](${abs(routes.invest.pt)})`,
    "",
    "## English",
    "",
    `> ${en.meta.homeDescription}`,
    "",
    `- [Home](${abs(routes.home.en)}) · [Work](${abs(routes.work.en)}) · [About](${abs(routes.about.en)}) · [Invest](${abs(routes.invest.en)}) · [Contact](${abs(routes.contact.en)})`,
    `- [${product.name.en}](${abs(caseHref(product.slug, "en"))}): ${product.summary.en}`,
    "",
  );

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
