"use client";

import { useState, useEffect } from "react";
import { X, Megaphone } from "lucide-react";
import { siteConfig } from "@/config/site";

/**
 * AnnouncementBanner component that displays key news at the top of the viewport.
 * Fetches initial content from API and supports dismissal.
 */
export default function AnnouncementBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [announcement, setAnnouncement] = useState<string>("");

  useEffect(() => {
    // Check if user dismissed it in this session
    const isDismissed = sessionStorage.getItem("announcement-dismissed");
    if (!isDismissed) {
      // Fetch from API
      fetch("/api/announcements")
        .then((res) => res.json())
        .then((data) => {
          if (data && data.text) {
            setAnnouncement(data.text);
            setIsVisible(true);
          }
        })
        .catch(() => {
          // Fallback static announcement
          setAnnouncement(`Abstract submission is now open for ${siteConfig.name}! Submit before October 23, 2026.`);
          setIsVisible(true);
        });
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem("announcement-dismissed", "true");
  };

  if (!isVisible || !announcement) return null;

  return (
    <div className="relative bg-brand-primary text-white py-2 px-4 text-center text-small font-medium flex items-center justify-center gap-2 transition-all border-b border-blue-900/30">
      <Megaphone className="h-4 w-4 shrink-0 text-brand-accent" />
      <span className="pr-6">{announcement}</span>
      <button
        onClick={handleDismiss}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-white/80 hover:text-white rounded-sm transition-colors"
        aria-label="Dismiss announcement"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
