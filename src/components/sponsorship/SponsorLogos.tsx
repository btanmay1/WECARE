import React from "react";
import Image from "next/image";
import AnimatedCard from "@/components/shared/AnimatedCard";
import { siteConfig } from "@/config/site";
import type { Sponsor, SponsorshipTier } from "@/types/sponsorship";

export interface SponsorLogosProps {
  /** Sponsorship tier definitions (pricing + benefits). */
  tiers: SponsorshipTier[];
  /** Confirmed sponsor logos (TODO-safe placeholders). */
  confirmedSponsors: Sponsor[];
}

/**
 * SponsorLogos renders sponsorship tiers and confirmed sponsor logos.
 */
export default function SponsorLogos({
  tiers,
  confirmedSponsors,
}: SponsorLogosProps) {
  return (
    <div className="space-y-10">
      {/* Host institute is not a sponsorship tier, so it gets its own labeled block
          instead of being mixed into "Confirmed Sponsors" below. */}
      <div>
        <h3 className="text-h4 font-bold text-brand-text-heading">
          Host & Organizing Institute
        </h3>
        <AnimatedCard className="mt-4 p-5 border border-slate-200 rounded-2xl flex flex-col items-center gap-4 sm:flex-row sm:items-center">
          <div className="relative h-16 w-16 shrink-0">
            <Image
              src="/logo.png"
              alt="Thapar Institute of Engineering & Technology logo"
              fill
              className="object-contain"
              sizes="64px"
            />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-small font-semibold text-brand-text-heading">
              {siteConfig.conference.host}
            </p>
            <p className="text-xs text-brand-text-body">{siteConfig.conference.hostLocation}</p>
          </div>
        </AnimatedCard>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {tiers.map((tier) => (
          <AnimatedCard
            key={tier.id}
            className="p-6 border border-slate-200 rounded-2xl"
          >
            <h3 className="text-h4 font-bold text-brand-text-heading">
              {tier.name} Sponsor
            </h3>
            <p className="mt-2 text-small font-semibold text-brand-primary">
              {tier.price}
            </p>
            <ul className="mt-4 space-y-2 text-body text-brand-text-body">
              {tier.benefits.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-secondary shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </AnimatedCard>
        ))}
      </div>

      <div>
        <h3 className="text-h4 font-bold text-brand-text-heading">
          Confirmed Sponsors
        </h3>
        <p className="mt-2 text-body text-brand-text-body leading-relaxed">
          Logos and names will be updated as sponsorships are confirmed.
        </p>
        {confirmedSponsors.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {confirmedSponsors.map((s) => (
              <AnimatedCard
                key={s.id}
                className="p-5 border border-slate-200 rounded-2xl flex items-center justify-center min-h-[100px]"
              >
                <div className="text-center">
                  <div className="flex items-center justify-center">
                    <div className="relative w-[90px] h-[60px]">
                      <Image
                        src={s.logo}
                        alt={`Logo for ${s.name}`}
                        fill
                        className="object-contain"
                        sizes="90px"
                      />
                    </div>
                  </div>
                  <p className="mt-3 text-small font-semibold text-brand-text-heading">
                    {s.name}
                  </p>
                  <p className="text-xs text-brand-secondary">{s.tier}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        ) : (
          <p className="mt-6 text-small text-slate-500">
            TODO: Add confirmed sponsor logos.
          </p>
        )}
      </div>
    </div>
  );
}

