import React from "react";
import * as LucideIcons from "lucide-react";
import { Droplets, type LucideIcon } from "lucide-react";
import AnimatedCard from "@/components/shared/AnimatedCard";
import type { ThemeTrack } from "@/types/theme";

export interface ThemeCardProps {
  theme: ThemeTrack;
}

/**
 * Resolves a lucide-react icon component from its string name,
 * falling back to a sensible default if the name isn't recognized.
 */
function resolveIcon(name: string): LucideIcon {
  const icons = LucideIcons as unknown as Record<string, LucideIcon>;
  return icons[name] ?? Droplets;
}

/**
 * ThemeCard renders a conference theme track card with an icon badge,
 * track number, title, and description.
 */
export default function ThemeCard({ theme }: ThemeCardProps) {
  const Icon = resolveIcon(theme.icon);
  const trackNumber = String(theme.id).padStart(2, "0");

  return (
    <AnimatedCard className="group relative flex h-full flex-col overflow-hidden p-6 bg-white dark:bg-slate-900 border border-wecare-600/10 dark:border-white/10 rounded-2xl shadow-sm hover:shadow-md hover:border-wecare-400/30 transition-all duration-300">
      {/* Decorative background accent */}
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand-secondary/10 transition-transform duration-300 group-hover:scale-125" />

      <div className="relative flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-white">
          {/* eslint-disable-next-line react-hooks/static-components -- Icon is looked
              up from the static lucide-react icon table; the same theme.icon name
              always resolves to the same component reference. */}
          <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <span className="shrink-0 rounded-full bg-brand-background-alt px-2.5 py-1 text-caption font-semibold tracking-wide text-brand-text-body/70">
          Track {trackNumber}
        </span>
      </div>

      <h3 className="relative mt-4 text-h4 font-bold text-brand-text-heading leading-snug">
        {theme.title}
      </h3>
      <p className="relative mt-2.5 text-body text-brand-text-body leading-relaxed">
        {theme.description}
      </p>
    </AnimatedCard>
  );
}
