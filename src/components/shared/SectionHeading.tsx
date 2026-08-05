import React from "react";
import { cn } from "@/lib/utils";

export type SectionHeadingAlign = "left" | "center";
export type SectionHeadingTone = "light" | "dark";

export interface SectionHeadingProps {
  /** Optional small label above the title (e.g., "Conference Themes"). */
  eyebrow?: string;
  /** Main heading text. */
  title: string;
  /** Supporting description copy below the title. */
  description?: string;
  /** Text alignment for the heading block. */
  align?: SectionHeadingAlign;
  /** "dark" renders light text for use on the navy band; "light" (default) is for white/gray page background. */
  tone?: SectionHeadingTone;
  /** Show the short teal underline bar beneath the title (SCOPE-style divider). */
  underline?: boolean;
  /** Optional wrapper className. */
  className?: string;
}

/**
 * SectionHeading renders consistent typography for section headers, with an
 * optional centered + teal-underline treatment mirroring the reference
 * conference site's "CALL FOR ABSTRACT / CONFERENCE THEMES" headings.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  underline = false,
  className,
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  return (
    <div
      className={cn(
        "space-y-2",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "text-small font-semibold tracking-wide uppercase",
            isDark ? "text-brand-secondary" : "text-brand-secondary",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "text-h3 sm:text-h2 font-bold",
          isDark ? "text-white" : "text-brand-text-heading",
          align === "center" && !eyebrow ? "uppercase tracking-wide text-h4 sm:text-h3" : "",
        )}
      >
        {title}
      </h2>
      {underline ? (
        <div
          className={cn(
            "h-1 w-14 rounded-full bg-brand-secondary",
            align === "center" ? "mx-auto" : "",
          )}
        />
      ) : null}
      {description ? (
        <p
          className={cn(
            "text-body leading-relaxed max-w-3xl",
            align === "center" ? "mx-auto" : "",
            isDark ? "text-slate-300" : "text-brand-text-body",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
