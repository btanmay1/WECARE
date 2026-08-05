"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { footerNavConfig } from "@/config/nav";
import { Input } from "@/components/ui/input";

/**
 * Footer component featuring page navigation, host institute details,
 * and newsletter submission form.
 */
export default function Footer() {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = React.useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to subscribe.");
      }

      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      setErrorMessage(message);
    }
  };

  return (
    <footer className="w-full bg-[#03231e] text-slate-200 border-t border-slate-800">
      {/* Top Section: Navigation + Newsletter */}
      <div className="container mx-auto px-4 py-10 sm:px-6 lg:py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Column 1: Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 shadow-sm">
              <Image
                src="/logo.png"
                alt="Thapar Institute of Engineering & Technology logo"
                width={44}
                height={44}
                className="h-full w-full object-contain"
              />
            </span>
            <h2 className="font-heading text-body font-bold text-white tracking-tight">
              {siteConfig.name}
            </h2>
          </div>
          <p className="text-small text-slate-400 leading-relaxed">
            International Conference on Water, Environment, Circular Economy, Adaptation, Restoration & Ecology.
          </p>
          <div className="pt-2 text-small text-slate-400">
            <p className="font-semibold text-white">Host Institute:</p>
            <p>Thapar Institute of Engineering and Technology (TIET)</p>
            <p className="text-xs text-slate-400">Deemed-to-be-University</p>
            <p className="text-xs text-slate-400 mt-1">P.O. Box 32, Bhadson Road, Patiala, Punjab – 147004, India</p>
          </div>
        </div>

        {/* Column 2: Navigation Links 1 */}
        <div className="space-y-4">
          <h3 className="text-small font-semibold text-white uppercase tracking-wide">Conference</h3>
          <ul className="space-y-2">
            {footerNavConfig.conference.map((link) => (
              <li key={link.title}>
                <Link href={link.href} className="text-small text-slate-400 hover:text-white transition-colors">
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Navigation Links 2 */}
        <div className="space-y-4">
          <h3 className="text-small font-semibold text-white uppercase tracking-wide">Authors & Registration</h3>
          <ul className="space-y-2">
            {footerNavConfig.authors.map((link) => (
              <li key={link.title}>
                <Link href={link.href} className="text-small text-slate-400 hover:text-white transition-colors">
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div className="space-y-4">
          <h3 className="text-small font-semibold text-white uppercase tracking-wide">Stay Updated</h3>
          <p className="text-small text-slate-400">
            Subscribe to our newsletter to receive deadlines, notifications, and schedule updates.
          </p>
          
          {status === "success" ? (
            <div className="flex items-start gap-2 bg-emerald-950/50 border border-emerald-800 p-3 rounded-sm text-emerald-300 text-small">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
              <span>Subscription successful! Thank you.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <Input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === "loading"}
                  required
                  className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus-visible:ring-brand-secondary focus-visible:border-slate-700 pr-10 text-small h-10"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-white transition-colors"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              {status === "error" && (
                <p className="text-xs text-rose-400">{errorMessage}</p>
              )}
            </form>
          )}
        </div>
      </div>

      {/* Bottom Section: Copyright */}
      <div className="w-full bg-[#021814] border-t border-white/5 py-5 text-center text-xs text-slate-500">
        <div className="container mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>
            Designed & Developed for{" "}
            <a href={siteConfig.links.tiet} target="_blank" rel="noreferrer" className="hover:text-white underline transition-colors">
              TIET Patiala
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
