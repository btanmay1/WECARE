"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { mainNavConfig } from "@/config/nav";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  onItemClick: () => void;
  pathname: string;
}

/**
 * MobileNav component rendered within the navigation drawer sheet.
 */
export default function MobileNav({ onItemClick, pathname }: MobileNavProps) {
  const [expandedItems, setExpandedItems] = React.useState<Record<string, boolean>>({});

  const toggleExpand = (title: string) => {
    setExpandedItems((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <nav className="flex flex-col space-y-3">
      {mainNavConfig.map((item) => {
        const hasChildren = !!item.children;
        const isExpanded = !!expandedItems[item.title];

        if (hasChildren) {
          return (
            <div key={item.title} className="flex flex-col space-y-1">
              <button
                onClick={() => toggleExpand(item.title)}
                className={cn(
                  "flex items-center justify-between w-full py-1 text-body font-medium transition-colors text-brand-text-heading hover:text-brand-primary text-left"
                )}
              >
                {item.title}
                <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", isExpanded && "rotate-180")} />
              </button>
              <div
                className={cn(
                  "flex flex-col pl-4 border-l border-slate-100 space-y-2 mt-1 overflow-hidden transition-all duration-200",
                  isExpanded ? "max-h-[300px] opacity-100 py-1" : "max-h-0 opacity-0"
                )}
              >
                {item.children?.map((child) => (
                  <Link
                    key={child.title}
                    href={child.href}
                    onClick={onItemClick}
                    className={cn(
                      "py-1 text-small transition-colors hover:text-brand-primary",
                      pathname === child.href ? "text-brand-primary font-semibold" : "text-brand-text-body"
                    )}
                  >
                    {child.title}
                  </Link>
                ))}
              </div>
            </div>
          );
        }

        return (
          <Link
            key={item.title}
            href={item.href}
            onClick={onItemClick}
            className={cn(
              "py-1 text-body font-medium transition-colors hover:text-brand-primary",
              pathname === item.href ? "text-brand-primary font-semibold" : "text-brand-text-body"
            )}
          >
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}
