import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * robots.txt rules for search engines.
 */
export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.url.replace(/\/$/, "");
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${base}/sitemap.xml`,
  };
}

