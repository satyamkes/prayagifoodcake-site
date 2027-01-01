"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { COPY, useLanguage } from "@/lib/i18n";

export function Navbar() {
  const { lang } = useLanguage();
  const t = COPY[lang];

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#cakes", label: t.nav.cakes },
    { href: "#customize", label: t.nav.customize },
    { href: "#chef", label: t.nav.chef },
    { href: "#how-to-order", label: t.nav.howToOrder },
    { href: "#contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 mx-auto w-full max-w-6xl px-2.5 pt-2.5 sm:px-6 sm:pt-4">
      <div
        className={`w-full rounded-2xl border transition-all duration-300 sm:rounded-3xl ${
          scrolled
            ? "border-[#E6D9DD] bg-white/95 shadow-card backdrop-blur-md dark:border-gold/20 dark:bg-[#0F0B0E]/95"
            : "border-[#EAE0E3] bg-white/92 shadow-warm backdrop-blur-sm dark:border-gold/15 dark:bg-[#0F0B0E]/92"
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-7 sm:py-3">
          <a
            href="#"
            aria-label={t.brand}
            className="group flex shrink-0 items-center focus:outline-none dark:rounded-xl dark:bg-cream/95 dark:px-2 dark:py-1 sm:dark:px-3 sm:dark:py-1.5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand/logo-wordmark.png"
              alt={t.brand}
              className="h-8 w-auto max-w-[145px] object-contain object-left sm:h-10 sm:max-w-none lg:h-12 xl:h-14"
            />
          </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-espresso-deep/85 transition-colors hover:text-maroon dark:text-[#F4E8D8]/85 dark:hover:text-gold-light"
            >
              {link.label}
            </a>
          ))}
          <LanguageToggle />
          <ThemeToggle />
          <a
            href="#customize"
            className="whitespace-nowrap rounded-full bg-maroon px-5 py-2.5 text-sm font-medium text-cream shadow-sm transition hover:bg-maroon-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon dark:bg-gold dark:text-espresso-deep dark:hover:bg-gold-light"
          >
            {t.nav.preorderNow}
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gold/40 text-maroon dark:border-gold/30 dark:text-gold-light"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-gold/20 px-4 pb-4 pt-3 dark:border-gold/15 lg:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-espresso-deep hover:bg-cream-dark dark:text-[#F4E8D8] dark:hover:bg-[#2A1C20]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#customize"
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex min-h-[44px] items-center justify-center rounded-full bg-maroon px-5 py-2.5 text-center text-sm font-medium text-cream dark:bg-gold dark:text-espresso-deep"
            >
              {t.nav.preorderNow}
            </a>
          </nav>
        </div>
      )}
      </div>
    </header>
  );
}
