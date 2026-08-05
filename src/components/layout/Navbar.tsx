"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { mainNavConfig, NavItem } from "@/config/nav";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import MobileNav from "./MobileNav";
import { useScrollSpy } from "@/hooks/useScrollSpy";

/**
 * Navbar component for desktop and mobile navigation.
 * Renders nested routes, handles active path styling, and triggers MobileNav drawer.
 */
export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  // Tracks which desktop dropdown is open by item title (keyboard + click controlled,
  // not hover-only — hover-only menus can't be reached via keyboard at all).
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);
  const navRef = React.useRef<HTMLElement>(null);

  // Close any open dropdown on outside click or Escape.
  React.useEffect(() => {
    if (!openDropdown) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openDropdown]);

  // Monitor scroll position to apply background blur styling
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Monitor home page sections for active navigation highlighting
  const activeSection = useScrollSpy(["about", "themes", "committee", "registration", "sponsors", "dates"], 120);

  // Check if a link (or any of its children) is active
  const isActive = (item: NavItem) => {
    if (pathname === "/") {
      if (item.href === "/" && !activeSection) return true;
      if (item.href !== "/" && activeSection && item.href.startsWith(`/${activeSection}`)) return true;
      return false;
    }
    if (item.href === "/" && pathname !== "/") return false;
    if (pathname === item.href) return true;
    if (item.children) {
      return item.children.some((child) => pathname === child.href);
    }
    return false;
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        isScrolled
          ? "bg-brand-primary/80 backdrop-blur-md shadow-md py-1"
          : "bg-brand-primary shadow-[0_1px_0_0_rgba(255,255,255,0.06)] py-3"
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
        {/* Brand/Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 shadow-sm ring-1 ring-black/5">
            <Image
              src="/logo.png"
              alt="Thapar Institute of Engineering & Technology logo"
              width={40}
              height={40}
              className="h-full w-full object-contain"
              priority
            />
          </span>
          <span className="flex flex-col items-center text-center leading-tight">
            <span className="font-heading text-body font-extrabold tracking-tight text-white sm:text-h6">
              {siteConfig.name}
            </span>
            <span className="text-caption font-semibold tracking-wide text-slate-300 uppercase hidden sm:inline">
              TIET, Patiala
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          ref={navRef}
          className="hidden lg:flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto no-scrollbar justify-end xl:justify-center"
        >
          {mainNavConfig.map((item) => {
            const active = isActive(item);

            if (item.children) {
              const isItemOpen = openDropdown === item.title;
              return (
                <div
                  key={item.title}
                  className="relative shrink-0"
                  onMouseEnter={() => setOpenDropdown(item.title)}
                  onMouseLeave={() => setOpenDropdown((cur) => (cur === item.title ? null : cur))}
                >
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={isItemOpen}
                    onClick={() => setOpenDropdown((cur) => (cur === item.title ? null : item.title))}
                    className={cn(
                      "flex items-center gap-1 whitespace-nowrap rounded-sm px-2 py-2 text-sm font-medium transition-colors hover:text-white",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary",
                      active ? "font-semibold text-white" : "text-slate-300"
                    )}
                  >
                    {item.title}
                    <ChevronDown
                      className={cn("h-3.5 w-3.5 opacity-70 transition-transform", isItemOpen && "rotate-180")}
                    />
                  </button>
                  <span
                    className={cn(
                      "pointer-events-none absolute inset-x-2 bottom-0.5 h-0.5 rounded-full bg-brand-secondary transition-transform origin-left",
                      active ? "scale-x-100" : "scale-x-0"
                    )}
                  />
                  {/* Dropdown Menu — controlled by click/keyboard, not hover-only, so keyboard-only
                      users can open it too. Still supports hover for mouse users via the wrapper above. */}
                  <div
                    role="menu"
                    aria-label={item.title}
                    className={cn(
                      "absolute left-0 mt-1 w-60 origin-top-left rounded-md border border-slate-200 bg-white p-1 shadow-lg shadow-slate-900/5 transition-all duration-150",
                      isItemOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
                    )}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.title}
                        href={child.href}
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className={cn(
                          "block rounded-sm px-3 py-2 text-small transition-colors hover:bg-slate-50 hover:text-brand-primary",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40",
                          pathname === child.href ? "bg-slate-50 text-brand-primary font-medium" : "text-brand-text-body"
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
                className={cn(
                  "relative shrink-0 whitespace-nowrap rounded-sm px-2 py-2 text-sm font-medium transition-colors hover:text-white",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary",
                  active ? "font-semibold text-white" : "text-slate-300"
                )}
              >
                {item.title}
                <span
                  className={cn(
                    "pointer-events-none absolute inset-x-2 bottom-0.5 h-0.5 rounded-full bg-brand-secondary transition-transform origin-left",
                    active ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* Quick CTA - Submission Portal */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/call-for-papers"
            className={cn(
              buttonVariants({ size: "sm" }),
              "shrink-0 whitespace-nowrap rounded-full bg-brand-secondary hover:bg-brand-secondary/90 text-brand-primary font-semibold px-5",
            )}
          >
            Submit Abstract
          </Link>
        </div>

        {/* Mobile Hamburger Drawer Trigger — a single persistent CTA lives in the drawer
            footer below, so it doesn't compete with a duplicate inline button here. */}
        <div className="lg:hidden flex items-center gap-2">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger>
              <Button variant="ghost" size="icon" className="h-10 w-10 text-white hover:bg-white/10 hover:text-white" aria-label="Open menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px] p-0 flex flex-col bg-white">
              <SheetHeader className="p-6 border-b border-slate-100 text-left">
                <SheetTitle className="font-heading text-body-lg font-bold text-brand-primary">
                  {siteConfig.name}
                </SheetTitle>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto px-6 py-4">
                <MobileNav onItemClick={() => setIsOpen(false)} pathname={pathname} />
              </div>
              <div className="p-6 border-t border-slate-100 bg-slate-50">
                <Link
                  href="/call-for-papers"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    buttonVariants(),
                    "w-full rounded-full bg-brand-secondary hover:bg-brand-secondary/90 text-brand-primary font-semibold",
                  )}
                >
                  Submit Abstract
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
