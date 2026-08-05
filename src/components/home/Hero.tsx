"use client";

import React from "react";
import Image from "next/image";
import CTAButton from "@/components/shared/CTAButton";
import { useCountdown } from "@/hooks/useCountdown";
import { siteConfig } from "@/config/site";
import { themesData } from "@/data/themes";
import { committeeData } from "@/data/committee";

export interface HeroProps {
  /** Conference title shown as the main headline. */
  title: string;
  /** Short conference description (home + about intro). */
  intro: string;
  /** Dates text (already formatted for the UI). */
  dates: string;
  /** Venue text (already formatted for the UI). */
  venue: string;
}

/**
 * Hero section for the Home page — flat deep-navy band with a photo background of TIET admin block,
 * and a live stats and countdown strip directly under it.
 *
 * Stats are derived from the same data sources the rest of the site uses (themesData, committeeData)
 * and the countdown target comes from siteConfig, so nothing here can silently drift out of sync.
 */
export default function Hero({ title, dates }: HeroProps) {
  const { days: daysRemaining, isCompleted } = useCountdown(
    siteConfig.conference.startDateTime
  );

  const themeCount = themesData.length;
  const organizingFacultyCount =
    committeeData.find((g) => g.category === "organizing")?.members.length ?? 0;

  return (
    <section
      aria-label="WECARE 2027 introduction"
      className="relative min-h-[85vh] flex flex-col justify-between overflow-hidden text-white"
    >
      {/* Background Image using next/image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/tiet_admin.jpg"
          alt="TIET Administrative Clock Tower Building"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Teal -> Blue diagonal gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/90 via-brand-primary/80 to-[#0C447C]/85 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-transparent to-transparent opacity-80" />
      </div>

      {/* Hero Content — trimmed to: eyebrow → H1 → one combined dates/venue/host line → CTAs */}
      <div className="container relative z-10 mx-auto px-4 pt-28 pb-16 text-center sm:px-6 sm:pt-32 sm:pb-20 flex-grow flex flex-col justify-center">
        <p className="text-small font-semibold tracking-[0.16em] uppercase text-brand-secondary">
          WECARE 2027 · International Academic Conference
        </p>
        <h1 className="mx-auto mt-6 max-w-4xl font-heading text-[2.25rem] font-medium uppercase leading-[1.15] tracking-tight text-white sm:text-[3rem] lg:text-[3.75rem]">
          {title}
        </h1>

        <p className="mx-auto mt-8 max-w-3xl font-heading text-h5 font-semibold text-brand-secondary sm:text-h4 tracking-wider">
          {dates} · {siteConfig.conference.venueShort}
        </p>
        <p className="mx-auto mt-2 max-w-2xl text-body text-slate-200">
          Hosted by {siteConfig.conference.host}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <CTAButton
            href="/registration"
            className="rounded-full bg-brand-secondary hover:bg-brand-secondary/90 text-brand-primary font-semibold border-0 px-8 py-3 text-small transition-transform hover:scale-[1.03]"
          >
            Register Now
          </CTAButton>
          <CTAButton
            href="/call-for-papers"
            className="rounded-full bg-transparent hover:bg-white/10 text-white border-2 border-white/30 px-8 py-3 text-small transition-transform hover:scale-[1.03]"
          >
            Call for Papers
          </CTAButton>
        </div>
      </div>

      {/* Countdown & Live-Stat Strip — all values derived from data, not hand-typed */}
      <div className="relative z-10 w-full bg-brand-primary-soft/90 backdrop-blur-md border-t border-white/10">
        <div className="container mx-auto px-4 py-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-white/10">
            <div>
              <p
                className={
                  "text-h3 font-bold tracking-tight " +
                  (!isCompleted && daysRemaining <= 30 ? "text-brand-secondary" : "text-white")
                }
              >
                {isCompleted ? "Live" : daysRemaining}
              </p>
              <p className="text-caption text-brand-secondary/80 font-semibold uppercase tracking-wider mt-1">
                Days Remaining
              </p>
            </div>
            <div>
              <p className="text-h3 font-bold text-white tracking-tight">{themeCount}</p>
              <p className="text-caption text-brand-secondary/80 font-semibold uppercase tracking-wider mt-1">
                Themes & Tracks
              </p>
            </div>
            <div>
              <p className="text-h3 font-bold text-white tracking-tight">{organizingFacultyCount}</p>
              <p className="text-caption text-brand-secondary/80 font-semibold uppercase tracking-wider mt-1">
                Organizing Faculty
              </p>
            </div>
            <div>
              <p className="text-h3 font-bold text-white tracking-tight">
                {siteConfig.conference.durationDays} Days
              </p>
              <p className="text-caption text-brand-secondary/80 font-semibold uppercase tracking-wider mt-1">
                Conference Duration
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
