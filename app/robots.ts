import type { MetadataRoute } from "next";
import { config } from "@/content/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/sistema"] }],
    sitemap: `${config.url}/sitemap.xml`,
  };
}
