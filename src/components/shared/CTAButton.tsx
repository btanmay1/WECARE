"use client";

import React from "react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface CTAButtonProps {
  /** Button label/content. */
  children: React.ReactNode;
  /** Optional href to turn the CTA into a link. */
  href?: string;
  /** Optional click handler (ignored when `href` is provided). */
  onClick?: () => void;
  /** Button type for forms (defaults to `button`). */
  type?: "button" | "submit" | "reset";
  /** Optional aria-label override for icon-only usage. */
  "aria-label"?: string;
  className?: string;
}

/**
 * CTAButton is the standardized call-to-action button style for WECARE 2027.
 */
export default function CTAButton({
  children,
  href,
  onClick,
  type = "button",
  "aria-label": ariaLabel,
  className,
}: CTAButtonProps) {
  const base =
    "bg-brand-primary hover:bg-brand-primary/90 text-white border border-brand-primary/10";

  if (href) {
    return (
      <Link
        href={href}
        className={cn(buttonVariants(), base, className)}
        aria-label={ariaLabel}
      >
        {children}
      </Link>
    );
  }

  return (
    <Button
      className={`${base} ${className ?? ""}`}
      onClick={onClick}
      aria-label={ariaLabel}
      type={type}
    >
      {children}
    </Button>
  );
}

