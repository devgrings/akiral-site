import type { MetadataRoute } from "next";
import { config } from "@/content/config";

/**
 * Buscadores e assistentes de IA liberados de forma explícita (P18), para que a Akiral
 * apareça em respostas do ChatGPT, Claude, Perplexity, Gemini e Copilot. /sistema fica fora.
 */
const aiAgents = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended", "Bingbot", "DuckAssistBot", "Meta-ExternalAgent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/sistema"] },
      { userAgent: aiAgents, allow: "/", disallow: ["/sistema"] },
    ],
    sitemap: `${config.url}/sitemap.xml`,
    host: config.url,
  };
}
