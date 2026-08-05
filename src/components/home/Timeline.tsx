import React from "react";
import { Badge } from "@/components/ui/badge";
import AnimatedCard from "@/components/shared/AnimatedCard";
import type { ImportantDate } from "@/data/important-dates";
import SectionHeading from "@/components/shared/SectionHeading";
import Link from "next/link";

export interface TimelineProps {
  /** Timeline items rendered in chronological order. */
  items: ImportantDate[];
  /** Optional heading for the block. */
  heading?: string;
  /** Optional view-more link to the full dates route. */
  viewMoreHref?: string;
  /** Optional view-more link label. */
  viewMoreLabel?: string;
}

function toDate(rawDate: string): Date {
  return new Date(`${rawDate}T00:00:00Z`);
}

/**
 * Timeline renders important conference dates.
 */
export default function Timeline({
  items,
  heading = "Important Dates",
  viewMoreHref,
  viewMoreLabel,
}: TimelineProps) {
  const sorted = [...items].sort((a, b) => toDate(a.rawDate).getTime() - toDate(b.rawDate).getTime());

  return (
    <section id="dates" aria-label="Important conference timeline">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <SectionHeading
            eyebrow="Schedule"
            title={heading}
            description="Key deadlines for abstract submission, notification, and registration."
          />
          {viewMoreHref ? (
            <Link
              href={viewMoreHref}
              className="text-brand-primary font-semibold hover:underline text-small"
            >
              {viewMoreLabel ?? "View all dates →"}
            </Link>
          ) : null}
        </div>

        <div className="mt-10 space-y-4">
          {sorted.map((item) => (
            <AnimatedCard key={item.id} className="p-6 border border-slate-200 rounded-2xl">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-small font-semibold tracking-wider uppercase text-brand-primary">
                      {item.date}
                    </p>
                    {item.isWarning ? (
                      <Badge variant="secondary">TODO</Badge>
                    ) : null}
                  </div>
                  <h3 className="mt-2 text-h4 font-bold text-brand-text-heading">
                    {item.title}
                  </h3>
                  {item.note ? (
                    <p className="mt-2 text-body text-brand-text-body">
                      {item.note}
                    </p>
                  ) : null}
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}

