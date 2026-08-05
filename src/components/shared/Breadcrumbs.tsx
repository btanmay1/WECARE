"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

/**
 * Breadcrumbs component that displays dynamic path navigation.
 * Generates breadcrumbs from url segments.
 */
export default function Breadcrumbs() {
  const pathname = usePathname();

  // Don't show breadcrumbs on homepage
  if (pathname === "/") return null;

  const segments = pathname.split("/").filter(Boolean);

  return (
    <nav className="flex py-3 px-4 bg-slate-50 border-b border-slate-100" aria-label="Breadcrumb">
      <div className="container mx-auto px-2 flex items-center space-x-1 sm:space-x-2 text-xs sm:text-small text-slate-500 font-medium overflow-x-auto whitespace-nowrap">
        {/* Home Link */}
        <Link
          href="/"
          className="flex items-center gap-1.5 text-slate-500 hover:text-brand-primary transition-colors"
        >
          <Home className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Home</span>
        </Link>

        {/* Dynamic Segments */}
        {segments.map((segment, index) => {
          const href = `/${segments.slice(0, index + 1).join("/")}`;
          const isLast = index === segments.length - 1;

          // Convert kebab-case to Title Case for labels
          const label = segment
            .replace(/-/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase());

          return (
            <div key={href} className="flex items-center space-x-1 sm:space-x-2">
              <ChevronRight className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              {isLast ? (
                <span className="text-brand-primary font-semibold select-none" aria-current="page">
                  {label}
                </span>
              ) : (
                <Link
                  href={href}
                  className="text-slate-500 hover:text-brand-primary transition-colors"
                >
                  {label}
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
