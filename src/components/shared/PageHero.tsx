import React from "react";
import { cn } from "@/lib/utils";

export interface PageHeroProps {
  /** Inner page title text. */
  title: string;
  /** Optional supporting description. */
  description?: string;
  /** Optional right-side actions (buttons/links). */
  actions?: React.ReactNode;
  /** Optional banner class overrides. */
  className?: string;
}

/**
 * PageHero renders the consistent banner used across inner routes: a
 * compact version of the home page's deep-water gradient band, tapered by
 * the same contour-line signature motif.
 */
export default function PageHero({
  title,
  description,
  actions,
  className,
}: PageHeroProps) {
  return (
    <section
      aria-label="Page header"
      className={cn(
        "relative overflow-hidden bg-brand-primary",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]"
        viewBox="0 0 1200 300"
        preserveAspectRatio="none"
      >
        {[40, 100, 160, 220].map((y, i) => (
          <path
            key={y}
            d={`M-50,${y} C 250,${y - 40 + (i % 2) * 20} 450,${y + 30 - (i % 2) * 15} 700,${y} S 1150,${y - 25} 1300,${y + 5}`}
            stroke="white"
            strokeWidth="1.5"
            fill="none"
          />
        ))}
      </svg>

      <div className="container relative mx-auto px-4 pt-10 pb-14 sm:px-6 sm:pt-12 sm:pb-16">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h1 className="text-h2 font-bold tracking-tight text-white">
              {title}
            </h1>
            {description ? (
              <p className="mt-3 text-body leading-relaxed text-white/80">
                {description}
              </p>
            ) : null}
          </div>
          {actions ? <div className="flex gap-3">{actions}</div> : null}
        </div>
      </div>
    </section>
  );
}
