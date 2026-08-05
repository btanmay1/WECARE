import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const runtime = "edge";
export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Auto-generated Open Graph image for social/link-preview cards.
 * Next.js wires this up automatically for every route under this
 * segment via the `opengraph-image` file convention, so no static
 * /og-image.png asset is needed.
 */
export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "linear-gradient(135deg, #085041 0%, #0F6E56 55%, #1D9E75 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 32,
            fontWeight: 600,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#5DCAA5",
          }}
        >
          {siteConfig.conference.host}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.1,
          }}
        >
          {siteConfig.conference.title}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 34,
            fontWeight: 500,
            maxWidth: 900,
            color: "#E8F5F0",
          }}
        >
          {siteConfig.conference.fullTitle}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 40,
            fontSize: 30,
            fontWeight: 600,
            color: "white",
          }}
        >
          {siteConfig.conference.dates}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 8,
            fontSize: 26,
            color: "#C9E9DF",
          }}
        >
          {siteConfig.conference.venue}
        </div>
      </div>
    ),
    { ...size },
  );
}
