import React from "react";
import Link from "next/link";
import AnimatedCard from "@/components/shared/AnimatedCard";
import type { DownloadItem } from "@/data/downloads";

export interface DownloadCardProps {
  /** Downloads to render in a grid. */
  items: DownloadItem[];
}

/**
 * DownloadCard renders conference brochure/templates/forms links.
 */
export default function DownloadCard({ items }: DownloadCardProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((item) => (
        <AnimatedCard
          key={item.id}
          className="p-6 border border-slate-200 rounded-2xl"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-small font-semibold text-brand-secondary uppercase tracking-wider">
                {item.category}
              </p>
              <h3 className="mt-2 text-h4 font-bold text-brand-text-heading">
                {item.label}
              </h3>
              <p className="mt-2 text-body text-brand-text-body">
                File: <span className="font-semibold">{item.filename}</span>
              </p>
              <p className="mt-1 text-small text-slate-500">{item.filesize}</p>
            </div>
            <Link
              href={item.url}
              className="inline-flex items-center justify-center rounded-lg border border-brand-primary/20 text-brand-primary bg-brand-primary/5 px-4 py-2 text-small font-semibold hover:bg-brand-primary/10 transition-colors whitespace-nowrap"
            >
              Download
            </Link>
          </div>
        </AnimatedCard>
      ))}
    </div>
  );
}

