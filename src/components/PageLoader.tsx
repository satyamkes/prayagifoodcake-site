"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";

export function PageLoader() {
  const { lang } = useLanguage();
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const startTime = Date.now();
    const minDuration = 1100;
    const maxDuration = 2200;
    const fadeDuration = 520;

    let fadeTimer: number | undefined;
    let removeTimer: number | undefined;
    let triggered = false;

    const triggerExit = () => {
      if (triggered) return;
      triggered = true;
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, minDuration - elapsed);

      fadeTimer = window.setTimeout(() => {
        setFading(true);
        removeTimer = window.setTimeout(() => {
          setRemoved(true);
        }, fadeDuration);
      }, remaining);
    };

    if (document.readyState === "complete") {
      triggerExit();
    } else {
      window.addEventListener("load", triggerExit, { once: true });
    }

    const safetyTimer = window.setTimeout(triggerExit, maxDuration);

    return () => {
      window.removeEventListener("load", triggerExit);
      if (fadeTimer) window.clearTimeout(fadeTimer);
      if (removeTimer) window.clearTimeout(removeTimer);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading PrayagiFood Cakes"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F7F2F4] transition-opacity duration-500 ease-out dark:bg-[#070507] ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div
        className={`flex flex-col items-center transition-transform duration-500 ease-out ${
          fading ? "scale-95" : "scale-100"
        }`}
      >
        {/* Logo seal inside revolving gold & berry ring */}
        <div className="relative flex h-36 w-36 items-center justify-center rounded-full p-[3px] shadow-card sm:h-44 sm:w-44">
          <div className="loader-ring absolute inset-0 rounded-full" />
          <div className="relative z-10 flex h-full w-full items-center justify-center rounded-full bg-[#FCF9FA] p-2 dark:bg-[#120D10]">
            <img
              src="/images/brand/logo-seal.png"
              alt="PrayagiFood Cakes"
              decoding="sync"
              className="h-full w-full rounded-full object-contain"
            />
          </div>
        </div>

        {/* Brand tagline */}
        <p
          className={`mt-6 text-center text-maroon dark:text-gold-light ${
            lang === "en"
              ? "font-calligraphy text-2xl sm:text-[1.7rem]"
              : "font-serif text-xl font-medium"
          }`}
        >
          {lang === "en" ? "PrayagiFood Cakes" : "प्रयागीफूड केक्स"}
        </p>

        {/* Subtle progress bar */}
        <div className="mt-4 h-[2.5px] w-36 overflow-hidden rounded-full bg-maroon/10 dark:bg-gold/15 sm:w-44">
          <div className="loader-bar h-full rounded-full bg-gradient-to-r from-maroon via-gold to-terracotta dark:from-gold-dark dark:via-gold-light dark:to-gold" />
        </div>

        <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.22em] text-espresso-deep/60 dark:text-[#F4E8D8]/60">
          {lang === "en" ? "Baked fresh in Prayagraj" : "प्रयागराज में ताज़ा बेक"}
        </p>
      </div>
    </div>
  );
}
