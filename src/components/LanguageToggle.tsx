"use client";

import { useLanguage } from "@/lib/i18n";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex h-9 items-center rounded-full border border-[#E2D4D8] bg-[#FAF6F7] p-0.5 text-[11px] font-semibold dark:border-gold/25 dark:bg-[#161013] sm:h-10 sm:text-xs"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`h-full rounded-full px-2 transition sm:px-2.5 ${
          lang === "en"
            ? "bg-maroon text-cream dark:bg-gold dark:text-espresso-deep"
            : "text-espresso-deep/75 hover:text-maroon dark:text-[#F4E8D8]/75 dark:hover:text-gold-light"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("hi")}
        aria-pressed={lang === "hi"}
        className={`h-full rounded-full px-2 transition sm:px-2.5 ${
          lang === "hi"
            ? "bg-maroon text-cream dark:bg-gold dark:text-espresso-deep"
            : "text-espresso-deep/75 hover:text-maroon dark:text-[#F4E8D8]/75 dark:hover:text-gold-light"
        }`}
      >
        हिं
      </button>
    </div>
  );
}
