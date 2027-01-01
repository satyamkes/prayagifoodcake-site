"use client";

import { useEffect, useRef, useState } from "react";
import { COPY, useLanguage } from "@/lib/i18n";

export interface HeroCakeSlide {
  src: string;
  title: string;
  category: string;
}

interface HeroCakeShowcaseProps {
  slides: HeroCakeSlide[];
}

export function HeroCakeShowcase({ slides }: HeroCakeShowcaseProps) {
  const { lang } = useLanguage();
  const t = COPY[lang].hero;

  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const lastSwitchTimeRef = useRef<number>(0);
  const touchStartXRef = useRef<number | null>(null);
  const switchedDuringTouchRef = useRef<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  if (slides.length === 0) return null;

  const advanceSlide = () => {
    lastSwitchTimeRef.current = Date.now();
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    lastSwitchTimeRef.current = Date.now();
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartXRef.current = touch.clientX;
    lastPosRef.current = { x: touch.clientX, y: touch.clientY };
    switchedDuringTouchRef.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const touch = e.touches[0];
    if (!touch) return;

    const prev = lastPosRef.current;
    if (!prev) {
      lastPosRef.current = { x: touch.clientX, y: touch.clientY };
      return;
    }

    const distance = Math.hypot(touch.clientX - prev.x, touch.clientY - prev.y);
    const elapsed = Date.now() - lastSwitchTimeRef.current;

    if (distance >= 55 && elapsed >= 220) {
      lastPosRef.current = { x: touch.clientX, y: touch.clientY };
      switchedDuringTouchRef.current = true;
      advanceSlide();
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    lastPosRef.current = null;

    if (switchedDuringTouchRef.current) {
      return;
    }

    if (endX !== undefined) {
      const diff = startX - endX;
      if (Math.abs(diff) >= 30) {
        switchedDuringTouchRef.current = true;
        if (diff > 0) advanceSlide();
        else prevSlide();
      }
    }
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    if (!reducedMotion && Date.now() - lastSwitchTimeRef.current > 350) {
      advanceSlide();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;

    const prev = lastPosRef.current;
    if (!prev) {
      lastPosRef.current = { x: e.clientX, y: e.clientY };
      return;
    }

    const distance = Math.hypot(e.clientX - prev.x, e.clientY - prev.y);
    const elapsed = Date.now() - lastSwitchTimeRef.current;

    if (distance >= 70 && elapsed >= 240) {
      lastPosRef.current = { x: e.clientX, y: e.clientY };
      advanceSlide();
    }
  };

  const handlePointerLeave = () => {
    lastPosRef.current = null;
  };

  const handleClick = () => {
    if (switchedDuringTouchRef.current) {
      switchedDuringTouchRef.current = false;
      return;
    }
    advanceSlide();
  };

  const current = slides[activeIndex];

  return (
    <div className="relative rounded-3xl border border-[#EFE1D5] bg-[#FFF8F2] p-4 shadow-card dark:border-gold/20 dark:bg-[#18130F]">
      <div
        role="button"
        tabIndex={0}
        aria-label={`Signature cakes showcase: showing ${current.title}. Click, tap, or move cursor to see next cake.`}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            advanceSlide();
          }
        }}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ touchAction: "pan-y" }}
        className="group relative aspect-square cursor-pointer select-none overflow-hidden rounded-2xl border border-gold/30 bg-cream-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon sm:aspect-[4/5]"
      >
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={slide.src}
              src={slide.src}
              alt={`${slide.title}, ${slide.category} by PrayagiFood Cakes Prayagraj`}
              className={`absolute inset-0 h-full w-full object-cover object-center ${
                reducedMotion
                  ? ""
                  : "transition-all duration-500 ease-out"
              } ${
                isActive
                  ? "z-10 scale-100 opacity-100"
                  : "z-0 scale-[1.04] opacity-0 pointer-events-none"
              }`}
            />
          );
        })}

        {/* Subtle bottom gradient for legible caption */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-espresso-deep/80 via-espresso-deep/30 to-transparent"
        />

        {/* Bottom cake caption + dots */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 p-4 text-cream">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-light">
              {current.category}
            </p>
            <p className="mt-0.5 font-serif text-lg font-semibold leading-snug">
              {current.title}
            </p>
          </div>
          <div className="flex items-center gap-1.5 pb-1">
            {slides.map((slide, idx) => (
              <span
                key={slide.src}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeIndex ? "w-4 bg-gold-light" : "w-1.5 bg-cream/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 pb-1 text-xs text-espresso-deep/75 dark:text-[#F4E8D8]/80">
        <span className="font-medium text-maroon dark:text-gold-light">
          {t.slideFooterLeft}
        </span>
        <span className="shrink-0 whitespace-nowrap rounded-full bg-gold/20 px-2.5 py-0.5 font-medium text-espresso dark:bg-gold/15 dark:text-gold-light">
          {t.slideFooterRight}
        </span>
      </div>
    </div>
  );
}
