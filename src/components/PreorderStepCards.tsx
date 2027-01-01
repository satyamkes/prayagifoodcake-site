"use client";

import { useState } from "react";
import { CalendarClock, Palette, Truck, RotateCw } from "lucide-react";
import { RevealOnScroll } from "./RevealOnScroll";
import { COPY, useLanguage } from "@/lib/i18n";

const STEP_ICONS = [Palette, CalendarClock, Truck];

export function PreorderStepCards() {
  const { lang } = useLanguage();
  const t = COPY[lang].steps;
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  function toggleCard(step: string) {
    setFlippedMap((prev) => ({
      ...prev,
      [step]: !prev[step],
    }));
  }

  return (
    <div className="mt-10 grid gap-6 md:grid-cols-3">
      {t.items.map((item, idx) => {
        const Icon = STEP_ICONS[idx];
        const isFlipped = Boolean(flippedMap[item.step]);

        return (
          <RevealOnScroll key={item.step} delayMs={idx * 90}>
            <button
              type="button"
              onClick={() => toggleCard(item.step)}
              aria-pressed={isFlipped}
              aria-label={`${item.title}. ${
                isFlipped ? "Click to show title" : "Click to view details"
              }`}
              className="group perspective-1000 block h-[250px] w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon/50 dark:focus-visible:ring-gold/50 sm:h-[265px]"
            >
              <div
                className={`preserve-3d relative h-full w-full transition-transform duration-500 ease-out motion-reduce:transition-none ${
                  isFlipped ? "rotate-y-180" : ""
                }`}
              >
                {/* FRONT FACE: Step Number, Icon, and Title */}
                <div
                  className={`backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#E6D9DD] bg-[#FCF8F9] p-6 shadow-sm transition-colors group-hover:border-gold/65 dark:border-gold/15 dark:bg-[#151013] dark:group-hover:border-gold/45 sm:p-7 ${
                    isFlipped ? "pointer-events-none" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl font-semibold text-gold-dark dark:text-gold">
                      {item.step}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-maroon/10 text-maroon transition-transform duration-300 group-hover:scale-105 dark:bg-gold/15 dark:text-gold-light">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-semibold leading-snug text-maroon dark:text-gold-light">
                      {item.title}
                    </h3>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-terracotta dark:text-gold">
                      <RotateCw className="h-3.5 w-3.5" />
                      <span>
                        {lang === "hi"
                          ? "विवरण देखने के लिए क्लिक करें"
                          : "Click to view details"}
                      </span>
                    </p>
                  </div>
                </div>

                {/* BACK FACE: Description revealed on flip */}
                <div
                  className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-gold/40 bg-maroon p-6 text-cream shadow-card dark:border-gold/30 dark:bg-[#1F0810] sm:p-7 ${
                    !isFlipped ? "pointer-events-none" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                      {item.step} · {item.title}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-cream/95 sm:text-[15px]">
                    {item.description}
                  </p>

                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-gold-light">
                    <RotateCw className="h-3.5 w-3.5" />
                    <span>
                      {lang === "hi" ? "वापस पलटें" : "Click to flip back"}
                    </span>
                  </p>
                </div>
              </div>
            </button>
          </RevealOnScroll>
        );
      })}
    </div>
  );
}
