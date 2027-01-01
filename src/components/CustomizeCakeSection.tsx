"use client";

import { useMemo, useState } from "react";
import { MessageCircle, CreditCard, Check, ChevronDown } from "lucide-react";
import { CAKE_FLAVORS } from "@/lib/validations";
import { getWhatsAppHref } from "@/lib/constants";
import type { CakeItem } from "./PreorderModal";
import { COPY, useLanguage } from "@/lib/i18n";

export interface CustomCakeSelection {
  cakeId?: string;
  flavor: string;
  weightKg: number;
  isEggless: boolean;
  customMessage: string;
  estimatedPriceOverride?: number;
}

interface CustomizeCakeSectionProps {
  cakes: CakeItem[];
  onApplyToPreorder: (selection: CustomCakeSelection) => void;
}

const KG_OPTIONS = [0.5, 1, 1.5, 2, 3, 5] as const;
const POUND_OPTIONS = [1, 2, 3, 4, 5, 6] as const;

export function CustomizeCakeSection({
  cakes,
  onApplyToPreorder,
}: CustomizeCakeSectionProps) {
  const { lang } = useLanguage();
  const t = COPY[lang].customize;
  const perKg = COPY[lang].gallery.perKg;

  const [occasionId, setOccasionId] = useState<
    "birthday" | "photo" | "theme" | "wedding"
  >("birthday");
  const [flavor, setFlavor] = useState<string>(CAKE_FLAVORS[0]);
  const [weightUnit, setWeightUnit] = useState<"kg" | "pound">("kg");
  const [weightKg, setWeightKg] = useState<number>(1);
  const [isEggless, setIsEggless] = useState<boolean>(true);
  const [shapeIndex, setShapeIndex] = useState<number>(0);
  const [frostingIndex, setFrostingIndex] = useState<number>(0);
  const [inscription, setInscription] = useState<string>("");
  const [themeNotes, setThemeNotes] = useState<string>("");

  const activeOccasion =
    t.occasions.find((o) => o.id === occasionId) || t.occasions[0];
  const shape = t.shapes[shapeIndex] || t.shapes[0];
  const frosting = t.frostings[frostingIndex] || t.frostings[0];

  const matchingCake = useMemo(() => {
    return (
      cakes.find((c) => c.category.slug === activeOccasion.categorySlug) ||
      cakes[0]
    );
  }, [cakes, activeOccasion.categorySlug]);

  const estimatedTotal = useMemo(() => {
    const base = Math.round(activeOccasion.pricePerKg * weightKg);
    const fondantAddon = frostingIndex === 3 ? 150 : 0;
    return base + fondantAddon;
  }, [activeOccasion.pricePerKg, weightKg, frostingIndex]);

  const customSummaryText = useMemo(() => {
    const parts = [
      `Style: ${activeOccasion.label}`,
      `Shape: ${shape}`,
      `Frosting: ${frosting}`,
      inscription ? `Message: "${inscription}"` : "",
      themeNotes ? `Design notes: ${themeNotes}` : "",
    ].filter(Boolean);
    return parts.join(" | ");
  }, [activeOccasion.label, shape, frosting, inscription, themeNotes]);

  const weightDisplay =
    weightUnit === "pound"
      ? `${weightKg * 2} ${lang === "hi" ? "पाउंड" : "Pound"} (${weightKg} kg)`
      : `${weightKg} kg (${weightKg * 2} ${lang === "hi" ? "पाउंड" : "Pound"})`;

  const whatsappHref = getWhatsAppHref(
    `Namaste PrayagiFood Cakes! I want to customize and order a cake:\n` +
      `- Style: ${activeOccasion.label}\n` +
      `- Flavor: ${flavor}\n` +
      `- Weight: ${weightDisplay} (${isEggless ? "100% Eggless" : "Classic"})\n` +
      `- Shape: ${shape}\n` +
      `- Frosting: ${frosting}\n` +
      (inscription ? `- Cake Message: "${inscription}"\n` : "") +
      (themeNotes ? `- Theme / Color Notes: ${themeNotes}\n` : "") +
      `- Estimated Total: ₹${estimatedTotal}`
  );

  function handleOpenOnlineCheckout() {
    onApplyToPreorder({
      cakeId: matchingCake?.id,
      flavor,
      weightKg,
      isEggless,
      customMessage: customSummaryText.slice(0, 180),
      estimatedPriceOverride: estimatedTotal,
    });
  }

  return (
    <section
      id="customize"
      className="rounded-2xl border border-gold/25 bg-white p-4 shadow-card dark:border-gold/15 dark:bg-[#0C090B] sm:rounded-3xl sm:p-10 lg:p-12"
    >
      <div>
        <div className="max-w-2xl">
          <p className="font-heading inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-terracotta dark:text-gold sm:text-sm">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-maroon dark:bg-gold"
            />
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-tight text-maroon dark:text-gold-light sm:text-5xl">
            {t.title}
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-espresso-deep/75 dark:text-[#F6EFE6]/75 sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Calm, Airy Customizer Controls */}
          <div className="min-w-0 space-y-7 rounded-2xl border border-gold/25 bg-[#FCF8F2] p-5 dark:border-gold/15 dark:bg-[#110D10] sm:rounded-3xl sm:p-8 lg:col-span-8">
            {/* 1. Occasion Style */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-deep/65 dark:text-[#F6EFE6]/65">
                {t.step1}
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {t.occasions.map((item) => {
                  const selected = item.id === occasionId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setOccasionId(item.id)}
                      className={`rounded-2xl border p-4 text-left transition-all duration-200 ${
                        selected
                          ? "border-maroon/70 bg-maroon/[0.04] shadow-sm dark:border-gold/70 dark:bg-gold/[0.08]"
                          : "border-gold/20 bg-white hover:border-gold/55 dark:border-gold/10 dark:bg-[#080607] dark:hover:border-gold/35"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-lg font-semibold text-maroon dark:text-gold-light">
                          {item.label}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            selected
                              ? "bg-maroon text-cream dark:bg-gold dark:text-espresso-deep"
                              : "bg-[#F6EFE3] text-maroon dark:bg-white/10 dark:text-gold-light"
                          }`}
                        >
                          ₹{item.pricePerKg}
                          {perKg}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-espresso-deep/65 dark:text-[#F6EFE6]/65">
                        {item.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Flavor & Preparation */}
            <div className="grid gap-5 border-t border-gold/20 pt-6 dark:border-gold/10 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="custom-flavor"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-deep/65 dark:text-[#F6EFE6]/65"
                >
                  {t.step2}
                </label>
                <div className="relative mt-2">
                  <select
                    id="custom-flavor"
                    value={flavor}
                    onChange={(e) => setFlavor(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-gold/25 bg-white py-2.5 pl-3.5 pr-10 text-base text-espresso-deep transition focus:border-maroon focus:outline-none dark:border-gold/20 dark:bg-[#080607] dark:text-[#F6EFE6] dark:focus:border-gold sm:text-sm"
                  >
                    {CAKE_FLAVORS.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-deep/50 dark:text-gold/70"
                  />
                </div>
              </div>

              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-deep/65 dark:text-[#F6EFE6]/65">
                  {t.step3}
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {[
                    { label: t.eggless, value: true },
                    { label: t.classic, value: false },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setIsEggless(opt.value)}
                      className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                        isEggless === opt.value
                          ? "border-maroon bg-maroon text-cream shadow-sm dark:border-gold dark:bg-gold dark:text-espresso-deep"
                          : "border-gold/25 bg-white text-espresso-deep/80 hover:border-gold/60 dark:border-gold/20 dark:bg-[#080607] dark:text-[#F6EFE6]/80"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Weight Pills (Kg or Pound) */}
            <div className="border-t border-gold/20 pt-6 dark:border-gold/10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-deep/65 dark:text-[#F6EFE6]/65">
                  {t.step4}
                </span>
                <div
                  role="group"
                  aria-label="Weight unit"
                  className="inline-flex rounded-full border border-gold/30 bg-white p-0.5 text-[11px] font-semibold dark:border-gold/20 dark:bg-[#080607]"
                >
                  <button
                    type="button"
                    onClick={() => setWeightUnit("kg")}
                    className={`rounded-full px-3 py-1 transition focus:outline-none ${
                      weightUnit === "kg"
                        ? "bg-maroon text-cream dark:bg-gold dark:text-espresso-deep"
                        : "text-espresso-deep/75 hover:text-maroon dark:text-[#F6EFE6]/75"
                    }`}
                  >
                    {lang === "hi" ? "किलो (Kg)" : "Kg"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setWeightUnit("pound");
                      if (weightKg > 3) setWeightKg(3);
                    }}
                    className={`rounded-full px-3 py-1 transition focus:outline-none ${
                      weightUnit === "pound"
                        ? "bg-maroon text-cream dark:bg-gold dark:text-espresso-deep"
                        : "text-espresso-deep/75 hover:text-maroon dark:text-[#F6EFE6]/75"
                    }`}
                  >
                    {lang === "hi" ? "पाउंड (Pound)" : "Pound"}
                  </button>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
                {weightUnit === "kg"
                  ? KG_OPTIONS.map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setWeightKg(w)}
                        className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon/40 dark:focus-visible:ring-gold/50 ${
                          weightKg === w
                            ? "border-maroon bg-maroon text-cream shadow-sm dark:border-gold dark:bg-gold dark:text-espresso-deep"
                            : "border-gold/25 bg-white text-espresso-deep/80 hover:border-gold/60 dark:border-gold/20 dark:bg-[#080607] dark:text-[#F6EFE6]/80"
                        }`}
                      >
                        {w} kg
                      </button>
                    ))
                  : POUND_OPTIONS.map((lbs) => {
                      const mappedKg = lbs * 0.5;
                      return (
                        <button
                          key={lbs}
                          type="button"
                          onClick={() => setWeightKg(mappedKg)}
                          className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon/40 dark:focus-visible:ring-gold/50 ${
                            weightKg === mappedKg
                              ? "border-maroon bg-maroon text-cream shadow-sm dark:border-gold dark:bg-gold dark:text-espresso-deep"
                              : "border-gold/25 bg-white text-espresso-deep/80 hover:border-gold/60 dark:border-gold/20 dark:bg-[#080607] dark:text-[#F6EFE6]/80"
                          }`}
                        >
                          {lbs} {lang === "hi" ? "पाउंड" : "Pound"}
                        </button>
                      );
                    })}
              </div>
            </div>

            {/* 5. Shape & Frosting */}
            <div className="grid gap-5 border-t border-gold/20 pt-6 dark:border-gold/10 sm:grid-cols-2">
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-deep/65 dark:text-[#F6EFE6]/65">
                  {t.step5}
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {t.shapes.map((s, idx) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setShapeIndex(idx)}
                      className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                        shapeIndex === idx
                          ? "border-maroon bg-maroon text-cream shadow-sm dark:border-gold dark:bg-gold dark:text-espresso-deep"
                          : "border-gold/25 bg-white text-espresso-deep/80 hover:border-gold/60 dark:border-gold/20 dark:bg-[#080607] dark:text-[#F6EFE6]/80"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="custom-frosting"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-deep/65 dark:text-[#F6EFE6]/65"
                >
                  {t.step6}
                </label>
                <div className="relative mt-2.5">
                  <select
                    id="custom-frosting"
                    value={frostingIndex}
                    onChange={(e) => setFrostingIndex(Number(e.target.value))}
                    className="w-full appearance-none rounded-xl border border-gold/25 bg-white py-2.5 pl-3.5 pr-10 text-base text-espresso-deep transition focus:border-maroon focus:outline-none dark:border-gold/20 dark:bg-[#080607] dark:text-[#F6EFE6] dark:focus:border-gold sm:text-sm"
                  >
                    {t.frostings.map((f, idx) => (
                      <option key={f} value={idx}>
                        {f}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-deep/50 dark:text-gold/70"
                  />
                </div>
              </div>
            </div>

            {/* 7. Inscription & Theme Notes */}
            <div className="grid gap-4 border-t border-gold/20 pt-6 dark:border-gold/10 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="custom-inscription"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-deep/65 dark:text-[#F6EFE6]/65"
                >
                  {t.messageLabel}
                </label>
                <input
                  id="custom-inscription"
                  type="text"
                  value={inscription}
                  onChange={(e) => setInscription(e.target.value)}
                  placeholder={t.messagePlaceholder}
                  className="mt-2 w-full rounded-xl border border-gold/25 bg-white px-3.5 py-2.5 text-base text-espresso-deep placeholder:text-espresso-deep/40 focus:border-maroon focus:outline-none dark:border-gold/20 dark:bg-[#080607] dark:text-[#F6EFE6] dark:placeholder:text-[#F6EFE6]/35 dark:focus:border-gold sm:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-theme-notes"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-deep/65 dark:text-[#F6EFE6]/65"
                >
                  {t.notesLabel}
                </label>
                <input
                  id="custom-theme-notes"
                  type="text"
                  value={themeNotes}
                  onChange={(e) => setThemeNotes(e.target.value)}
                  placeholder={t.notesPlaceholder}
                  className="mt-2 w-full rounded-xl border border-gold/25 bg-white px-3.5 py-2.5 text-base text-espresso-deep placeholder:text-espresso-deep/40 focus:border-maroon focus:outline-none dark:border-gold/20 dark:bg-[#080607] dark:text-[#F6EFE6] dark:placeholder:text-[#F6EFE6]/35 dark:focus:border-gold sm:text-sm"
                />
              </div>
            </div>
          </div>

          {/* Right: Serene Champagne Summary Card */}
          <div className="min-w-0 lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-gold/35 bg-gradient-to-b from-[#FCF7EE] to-[#F5EAD8] p-6 text-espresso-deep shadow-warm dark:border-gold/25 dark:from-[#171115] dark:to-[#0C090B] dark:text-[#F6EFE6] sm:p-7">
              <div className="flex items-center gap-3.5">
                {matchingCake?.imageUrl && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={matchingCake.imageUrl}
                    alt={activeOccasion.label}
                    className="h-14 w-14 shrink-0 rounded-2xl border border-gold/35 object-cover shadow-sm"
                  />
                )}
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta dark:text-gold">
                    {t.summaryEyebrow}
                  </p>
                  <h3 className="mt-0.5 font-serif text-xl font-semibold text-maroon dark:text-gold-light sm:text-2xl">
                    {activeOccasion.label}
                  </h3>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 border-y border-gold/25 py-4 text-sm text-espresso-deep/85 dark:border-gold/15 dark:text-[#F6EFE6]/85">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-maroon dark:text-gold" />
                  <span>{flavor}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-maroon dark:text-gold" />
                  <span>
                    {weightDisplay}, {isEggless ? t.eggless : t.classic}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-maroon dark:text-gold" />
                  <span>
                    {shape} ({t.shapeWord}), {frosting}
                  </span>
                </li>
                {inscription && (
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-maroon dark:text-gold" />
                    <span>
                      {t.messagePrefix}: &ldquo;{inscription}&rdquo;
                    </span>
                  </li>
                )}
              </ul>

              <div className="mt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-deep/65 dark:text-[#F6EFE6]/65">
                  {t.estimatedPrice}
                </p>
                <p className="mt-1 font-serif text-4xl font-semibold text-maroon dark:text-gold-light">
                  ₹{estimatedTotal}
                </p>
                <p className="mt-1 text-xs text-espresso-deep/70 dark:text-[#F6EFE6]/70">
                  {t.depositNotePrefix} (₹{Math.round(estimatedTotal * 0.5)}){" "}
                  {t.depositNoteSuffix}
                </p>
              </div>

              <div className="mt-6 space-y-2.5">
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#1F6F4A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#18583A]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>
                      {lang === "hi"
                        ? "व्हाट्सऐप पर ऑर्डर करें"
                        : "Order on WhatsApp"}
                    </span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleOpenOnlineCheckout}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-maroon px-5 py-3 text-sm font-semibold text-cream shadow-sm transition hover:bg-maroon-dark dark:bg-gold dark:text-espresso-deep dark:hover:bg-gold-light"
                >
                  <CreditCard className="h-4 w-4 shrink-0" />
                  <span>{t.payOnline}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
