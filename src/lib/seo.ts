import { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface MetadataProps {
  title?: string;
  description?: string;
  image?: string;
  icons?: string;
  noIndex?: boolean;
  /** Extra path-specific keywords to append to the site-wide keyword list. */
  keywords?: string[];
  /** Canonical path for this page, e.g. "/committee". Defaults to site root. */
  path?: string;
}

/**
 * Constructs dynamic metadata object for Next.js App Router pages.
 *
 * Pattern modeled on the meta layer used by AIDL-HCSY (Thapar): a
 * "Title | Short tagline | Host Institute"-style <title>, a keyword-rich
 * description packing dates + venue + topics + institute into one sentence,
 * fully-populated OG/Twitter cards, and an explicit canonical + robots tag
 * on every page (not just noIndex ones).
 */
export function constructMetadata({
  title,
  description = siteConfig.description,
  image,
  noIndex = false,
  keywords = [],
  path = "",
}: MetadataProps = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${siteConfig.name}`
    : siteConfig.title;
  const canonicalUrl = `${siteConfig.url}${path}`;

  return {
    title: fullTitle,
    description,
    keywords: [...siteConfig.keywords, ...keywords],
    authors: [{ name: siteConfig.conference.host }],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      // No explicit `images` here on purpose: omitting it lets Next.js fall
      // back to the auto-generated `opengraph-image.tsx` convention for
      // this route (or the nearest parent segment that has one). Pass
      // `image` explicitly only when a page needs a bespoke card image.
      ...(image ? { images: [{ url: image, alt: fullTitle }] } : {}),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(image ? { images: [image] } : {}),
      creator: siteConfig.twitterHandle,
    },
    metadataBase: new URL(siteConfig.url),
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
