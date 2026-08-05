"use client";

import { useState, useEffect } from "react";

/**
 * Hook to spy on sections and return the active section ID.
 * @param ids Array of section HTML element IDs to monitor
 * @param offsetPx Offset from top of viewport in pixels
 */
export function useScrollSpy(ids: string[], offsetPx = 100): string {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offsetPx;

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;

        const { top, bottom } = el.getBoundingClientRect();
        const absoluteTop = top + window.scrollY;
        const absoluteBottom = bottom + window.scrollY;

        if (scrollPosition >= absoluteTop && scrollPosition < absoluteBottom) {
          setActiveId(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Call once initially
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [ids, offsetPx]);

  return activeId;
}
