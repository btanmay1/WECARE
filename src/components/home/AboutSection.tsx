import React from "react";
import Link from "next/link";
import type { HostInstituteData } from "@/data/about";

export interface AboutSectionProps {
  /** Conference introductory paragraph. */
  intro: string;
  /** Host institute metadata + descriptive copy. */
  host: HostInstituteData;
  /** Optional view-more link to the full About route. */
  viewMoreHref?: string;
  /** Optional view-more link label. */
  viewMoreLabel?: string;
}

/**
 * AboutSection continues the hero's deep-navy band directly beneath it —
 * a two-column "About the Conference / About the Institute" layout,
 * mirroring the reference conference site's about section.
 */
export default function AboutSection({
  intro,
  host,
  viewMoreHref,
  viewMoreLabel,
}: AboutSectionProps) {
  return (
    <section id="about" aria-label="About WECARE 2027" className="relative bg-brand-primary">
      <div className="container relative mx-auto px-4 pb-16 pt-2 sm:px-6 lg:pb-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-h3 font-bold text-white">About the Conference</h2>
            <p className="mt-4 text-body-lg leading-relaxed text-slate-300">
              {intro}
            </p>
          </div>
          <div>
            <h2 className="text-h3 font-bold text-white">About the Institute</h2>
            <p className="mt-4 text-body-lg leading-relaxed text-slate-300">
              {host.overview}
            </p>
            <ul className="mt-5 space-y-2.5">
              {host.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-body text-slate-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-secondary" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {viewMoreHref ? (
          <div className="mt-8">
            <Link
              href={viewMoreHref}
              className="font-semibold text-brand-secondary hover:underline text-small"
            >
              {viewMoreLabel ?? "View more →"}
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
