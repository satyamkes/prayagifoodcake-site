"use client";

import { Award, Palette, IndianRupee, Clock, Check } from "lucide-react";
import { AccentUnderline } from "./AccentUnderline";
import { COPY, useLanguage } from "@/lib/i18n";

const CARD_STYLES = [
  {
    frameClass: "bg-gold/25 dark:bg-gold/20",
    beamClass: "revolving-light-beam",
    bgClass:
      "bg-white text-espresso-deep dark:bg-[#110D0A] dark:text-[#F7F1F3]",
    eyebrowClass: "text-maroon dark:text-gold-light",
    numberClass: "text-terracotta dark:text-gold",
    titleClass: "text-maroon dark:text-gold-light",
    bodyClass: "text-espresso-deep/80 dark:text-[#F7F1F3]/80",
    boxClass: "bg-[#FFF8F2] dark:bg-[#18130F]",
    boxFrameClass: "bg-[#EFE1D5] dark:bg-gold/20",
    checkClass:
      "bg-maroon/10 text-maroon dark:bg-gold/20 dark:text-gold-light",
    highlightTextClass: "text-espresso-deep/90 dark:text-[#F7F1F3]/90",
    icon: Award,
  },
  {
    frameClass: "bg-[#E7D4C3] dark:bg-gold/20",
    beamClass: "revolving-light-beam",
    bgClass:
      "bg-[#FFF8F2] text-espresso-deep dark:bg-[#18130F] dark:text-[#F7F1F3]",
    eyebrowClass: "text-terracotta dark:text-gold-light",
    numberClass: "text-maroon dark:text-gold",
    titleClass: "text-maroon dark:text-gold-light",
    bodyClass: "text-espresso-deep/80 dark:text-[#F7F1F3]/80",
    boxClass: "bg-[#F9E9D8] dark:bg-[#201812]",
    boxFrameClass: "bg-[#E4CFC0] dark:bg-gold/20",
    checkClass:
      "bg-terracotta/15 text-terracotta dark:bg-gold/20 dark:text-gold-light",
    highlightTextClass: "text-espresso-deep/90 dark:text-[#F7F1F3]/90",
    icon: Palette,
  },
  {
    frameClass: "bg-maroon/40 dark:bg-gold/25",
    beamClass: "revolving-light-beam-glow",
    bgClass:
      "bg-maroon text-cream dark:bg-[#240B14] dark:text-[#F7F1F3]",
    eyebrowClass: "text-gold-light",
    numberClass: "text-cream/75",
    titleClass: "text-white dark:text-gold-light",
    bodyClass: "text-cream/85",
    boxClass: "bg-[#55192E] dark:bg-[#1B070E]",
    boxFrameClass: "bg-maroon/40 dark:bg-gold/25",
    checkClass: "bg-gold/25 text-gold-light",
    highlightTextClass: "text-cream/95",
    icon: IndianRupee,
  },
  {
    frameClass: "bg-espresso/40 dark:bg-gold/25",
    beamClass: "revolving-light-beam-glow",
    bgClass:
      "bg-[#21151A] text-cream dark:bg-[#080608] dark:text-[#F7F1F3]",
    eyebrowClass: "text-gold-light",
    numberClass: "text-cream/75",
    titleClass: "text-white dark:text-gold-light",
    bodyClass: "text-cream/85",
    boxClass: "bg-[#1A1014] dark:bg-[#110D0A]",
    boxFrameClass: "bg-espresso/40 dark:bg-gold/25",
    checkClass: "bg-gold/25 text-gold-light",
    highlightTextClass: "text-cream/95",
    icon: Clock,
  },
];

export function WhySangamStack() {
  const { lang } = useLanguage();
  const t = COPY[lang].why;

  return (
    <section
      id="why-sangam"
      className="relative rounded-2xl border border-[#EFE1D5] bg-white p-4 shadow-card dark:border-gold/15 dark:bg-[#120E0B] sm:rounded-3xl sm:p-10 lg:p-12"
    >
      <div>
        <div className="mb-8 max-w-2xl sm:mb-12">
          <div className="inline-block">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-terracotta dark:text-gold sm:text-sm">
              {t.eyebrow}
            </p>
            <AccentUnderline className="w-full max-w-[160px]" />
          </div>
          <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-tight text-maroon dark:text-gold-light sm:text-5xl">
            {t.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-espresso-deep/80 dark:text-[#F9E9D8]/80">
            {t.subtitle}
          </p>
        </div>

        {/* Sticky stacking deck of cards with visible 360° revolving light border */}
        <div className="relative space-y-5 pb-4 sm:space-y-7 sm:pb-6">
          {t.cards.map((card, index) => {
            const style = CARD_STYLES[index];
            const Icon = style.icon;
            const mobileTop = 82 + index * 8;
            const desktopTop = 104 + index * 14;
            return (
              <div
                key={card.number}
                style={
                  {
                    "--mobile-top": `${mobileTop}px`,
                    "--desktop-top": `${desktopTop}px`,
                    zIndex: 10 + index,
                  } as React.CSSProperties
                }
                className={`sticky top-[var(--mobile-top)] overflow-hidden rounded-2xl p-[2.5px] shadow-warm sm:top-[var(--desktop-top)] sm:rounded-3xl ${style.frameClass}`}
              >
                {/* 360-degree revolving light border */}
                <div
                  aria-hidden="true"
                  style={{ animationDelay: `${index * -1.2}s` }}
                  className={`${style.beamClass} pointer-events-none`}
                />

                <div
                  className={`relative z-10 rounded-[calc(1rem-2.5px)] p-5 sm:rounded-[calc(1.5rem-2.5px)] sm:p-9 md:p-10 ${style.bgClass}`}
                >
                  <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center md:gap-10">
                    <div className="max-w-xl">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] ${style.eyebrowClass}`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {card.tag}
                        </span>
                        <span
                          className={`font-serif text-sm font-semibold ${style.numberClass}`}
                        >
                          {card.number} / 04
                        </span>
                      </div>

                      <h3
                        className={`mt-3 font-serif text-xl font-semibold leading-snug sm:mt-4 sm:text-3xl lg:text-4xl ${style.titleClass}`}
                      >
                        {card.title}
                      </h3>

                      <p
                        className={`mt-2.5 text-sm leading-relaxed sm:mt-3.5 sm:text-base ${style.bodyClass}`}
                      >
                        {card.body}
                      </p>
                    </div>

                    <div
                      className={`relative shrink-0 overflow-hidden rounded-2xl p-[2px] md:w-80 ${style.boxFrameClass}`}
                    >
                      <div
                        aria-hidden="true"
                        style={{ animationDelay: `${index * -1.2}s` }}
                        className={`${style.beamClass} pointer-events-none`}
                      />
                      <ul
                        className={`relative z-10 space-y-2.5 rounded-[calc(1rem-2px)] p-4 text-xs sm:space-y-3 sm:p-5 sm:text-sm ${style.boxClass}`}
                      >
                        {card.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${style.checkClass}`}
                            >
                              <Check className="h-2.5 w-2.5 stroke-[2.75]" />
                            </span>
                            <span
                              className={`font-medium ${style.highlightTextClass}`}
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
