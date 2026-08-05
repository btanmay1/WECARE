import React from "react";
import Image from "next/image";
import AnimatedCard from "@/components/shared/AnimatedCard";
import type { PublicationPartner } from "@/types/publication";

export interface PublicationCardProps {
  /** Publication partners to render. */
  partners: PublicationPartner[];
}

/**
 * PublicationCard renders the proceedings/journal partner details in a grid.
 */
export default function PublicationCard({ partners }: PublicationCardProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {partners.map((partner) => (
        <AnimatedCard
          key={partner.id}
          className="p-6 border border-slate-200 rounded-2xl"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="text-h4 font-bold text-brand-text-heading">
                {partner.name}
              </h3>
              <p className="mt-2 text-small font-semibold text-brand-primary">
                {partner.type}
              </p>
            </div>
            {partner.logo ? (
              <div className="relative shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white w-[64px] h-[64px] flex items-center justify-center">
                <Image
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  fill
                  className="object-contain"
                  sizes="64px"
                />
              </div>
            ) : null}
          </div>

          {partner.description ? (
            <p className="mt-4 text-body text-brand-text-body leading-relaxed">
              {partner.description}
            </p>
          ) : null}

          <div className="mt-5">
            <p className="text-small font-semibold text-brand-secondary uppercase tracking-wider">
              Indexing
            </p>
            <ul className="mt-2 space-y-2">
              {partner.indexing.map((idx) => (
                <li key={idx} className="text-body text-brand-text-body">
                  • {idx}
                </li>
              ))}
            </ul>
          </div>
        </AnimatedCard>
      ))}
    </div>
  );
}

