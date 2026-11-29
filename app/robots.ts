import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

// Private areas that should never be crawled.
const PRIVATE_PATHS = ["/admin", "/api/"];

export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.url.replace(/\/$/, "");
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
      // Explicitly welcome search + AI-search crawlers. A named group replaces the
      // "*" group for that bot, so the private-path rules are repeated here.
      {
        userAgent: ["Googlebot", "OAI-SearchBot", "PerplexityBot"],
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
    ],
    // The obsolete (Yandex-only) `Host` directive is intentionally omitted.
    sitemap: `${base}/sitemap.xml`,
  };
}
