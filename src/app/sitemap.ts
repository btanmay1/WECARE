import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Static sitemap for the conference website.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const routes = [
    "/",
    "/about",
    "/about/host-institute",
    "/themes",
    "/call-for-papers",
    "/call-for-papers/submission-guidelines",
    "/committee",
    "/committee/organizing",
    "/committee/advisory",
    "/committee/technical",
    "/speakers",
    "/registration",
    "/registration/instructions",
    "/publication",
    "/dates",
    "/venue",
    "/venue/accommodation",
    "/downloads",
    "/sponsors",
    "/contact",
  ];

  const nowIso = new Date().toISOString();
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: nowIso,
    changeFrequency: "yearly",
    priority: route === "/" ? 1 : 0.7,
  }));
}

