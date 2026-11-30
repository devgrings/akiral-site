import type { MetadataRoute } from "next";
import { config } from "@/content/config";

/** Buscadores tradicionais e de respostas liberados de forma explícita (P18). */
const aiAgents = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended", "Bingbot", "DuckAssistBot", "Meta-ExternalAgent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: aiAgents, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${config.url}/sitemap.xml`,
    host: config.url,
  };
}
