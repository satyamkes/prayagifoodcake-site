"use client";

import { Award, Palette, IndianRupee, Clock } from "lucide-react";
import { COPY, useLanguage } from "@/lib/i18n";

const CARD_STYLES = [
  {
    bgClass:
      "bg-[#FDF9F3] border-gold/35 text-espresso-deep dark:bg-[#110D10] dark:border-gold/20 dark:text-[#F6EFE6]",
    accentClass: "text-terracotta dark:text-gold-light",
    badgeClass: "bg-maroon/10 text-maroon dark:bg-gold/15 dark:text-gold-light",
    icon: Award,
  },
  {
    bgClass:
      "bg-[#F9F1E4] border-gold/40 text-espresso-deep dark:bg-[#171115] dark:border-gold/25 dark:text-[#F6EFE6]",
    accentClass: "text-maroon dark:text-gold-light",
    badgeClass:
      "bg-terracotta/15 text-terracotta dark:bg-terracotta/30 dark:text-gold-light",
    icon: Palette,
  },
  {
    bgClass:
      "bg-maroon text-cream border-gold/40 dark:bg-[#2B0B14] dark:border-gold/30",
    accentClass: "text-gold-light",
    badgeClass: "bg-cream/15 text-gold-light",
    icon: IndianRupee,
  },
  {
    bgClass:
      "bg-espresso-deep text-cream border-gold/45 dark:bg-[#050406] dark:border-gold/35",
    accentClass: "text-gold",
    badgeClass: "bg-gold/20 text-gold-light",
    icon: Clock,
  },
];

export function WhySangamStack() {
  const { lang } = useLanguage();
  const t = COPY[lang].why;

  return (
    <section
      id="why-sangam"
      className="relative rounded-2xl border border-gold/30 bg-white p-4 shadow-card dark:border-gold/15 dark:bg-[#0C090B] sm:rounded-3xl sm:p-10 lg:p-12"
    >
      <div>
        <div className="mb-8 max-w-2xl sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta dark:text-gold">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-maroon dark:text-gold-light sm:text-5xl">
            {t.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-espresso-deep/80 dark:text-[#F4E8D8]/80">
            {t.subtitle}
          </p>
        </div>

        {/* Sticky stacking deck of cards (pure CSS position: sticky) */}
        <div className="relative space-y-6 pb-4 sm:space-y-8 sm:pb-8">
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
                className={`sticky top-[var(--mobile-top)] rounded-2xl border p-5 shadow-card transition-shadow sm:top-[var(--desktop-top)] sm:rounded-3xl sm:p-10 md:p-12 ${style.bgClass}`}
              >
                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center md:gap-8">
                  <div className="max-w-xl">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider sm:px-3.5 sm:text-xs ${style.badgeClass}`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {card.tag}
                      </span>
                      <span
                        className={`font-serif text-sm font-medium ${style.accentClass}`}
                      >
                        {card.number} / 04
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-serif text-xl font-semibold leading-snug sm:mt-5 sm:text-4xl">
                      {card.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed opacity-85 sm:mt-4 sm:text-base">
                      {card.body}
                    </p>
                  </div>

                  <div className="shrink-0 md:w-72">
                    <ul className="space-y-2 rounded-2xl border border-current/15 bg-black/5 p-4 text-xs sm:space-y-3 sm:p-5 sm:text-sm">
                      {card.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold"
                          />
                          <span className="opacity-90">{item}</span>
                        </li>
                      ))}
                    </ul>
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
