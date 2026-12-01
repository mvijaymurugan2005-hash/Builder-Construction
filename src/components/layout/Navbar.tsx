"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { BrandSettings } from "@/types/database";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

interface NavbarProps {
  brand: BrandSettings;
}

export function Navbar({ brand }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || !isHome || mobileOpen
          ? "border-b border-white/10 bg-navy/95 backdrop-blur-md shadow-sm"
          : "border-b border-white/10 bg-navy/40 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Brand Monogram & Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-gold"
        >
          <span className="flex h-10 w-10 items-center justify-center border border-gold/60 bg-navy text-sm font-serif font-semibold tracking-widest text-gold transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-navy">
            {brand.shortName.slice(0, 2).toUpperCase()}
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-lg font-semibold tracking-wide text-white leading-tight">
              {brand.companyName}
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-gold/80">
              {brand.shortName}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-9 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-sm font-medium tracking-wide transition-colors",
                  active ? "text-gold" : "text-white/80 hover:text-white"
                )}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-gold" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-gold bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-navy transition-all hover:bg-gold-light"
          >
            Schedule Consultation
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white transition-colors hover:border-gold hover:text-gold md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-navy px-6 py-6 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "border-b border-white/10 pb-3 text-base font-medium transition-colors",
                    active ? "text-gold" : "text-white/85 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center justify-center gap-2 bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-navy"
            >
              Schedule Consultation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
