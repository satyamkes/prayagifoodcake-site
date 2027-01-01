"use client";

import { useMemo, useState } from "react";
import { MessageCircle, CreditCard, Check } from "lucide-react";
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

const WEIGHT_OPTIONS = [0.5, 1, 1.5, 2, 3, 5] as const;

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

  const whatsappHref = getWhatsAppHref(
    `Namaste PrayagiFood Cakes! I want to customize and order a cake:\n` +
      `- Style: ${activeOccasion.label}\n` +
      `- Flavor: ${flavor}\n` +
      `- Weight: ${weightKg} kg (${isEggless ? "100% Eggless" : "Classic"})\n` +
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
      className="rounded-2xl border border-gold/30 bg-white p-4 shadow-card dark:border-gold/15 dark:bg-[#0C090B] sm:rounded-3xl sm:p-10 lg:p-12"
    >
      <div>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta dark:text-gold">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-maroon dark:text-gold-light sm:text-5xl">
            {t.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-espresso-deep/80 dark:text-[#F4E8D8]/80 sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Interactive Customizer Controls */}
          <div className="min-w-0 space-y-6 rounded-2xl border border-gold/30 bg-[#FDF9F3] p-4 shadow-sm dark:border-gold/15 dark:bg-[#120E11] sm:space-y-7 sm:rounded-3xl sm:p-8 lg:col-span-8">
            {/* 1. Occasion Style */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-espresso-deep/80 dark:text-[#F4E8D8]/85">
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
                      className={`rounded-2xl border p-4 text-left transition ${
                        selected
                          ? "border-maroon bg-maroon/5 ring-1 ring-maroon dark:border-gold dark:bg-gold/10 dark:ring-gold"
                          : "border-gold/30 bg-white hover:border-maroon/50 dark:border-gold/15 dark:bg-[#080607] dark:hover:border-gold/45"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-lg font-semibold text-maroon dark:text-gold-light">
                          {item.label}
                        </span>
                        <span className="rounded-full bg-maroon/10 px-2.5 py-0.5 text-xs font-semibold text-maroon dark:bg-gold/15 dark:text-gold-light">
                          ₹{item.pricePerKg}
                          {perKg}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-espresso-deep/70 dark:text-[#F4E8D8]/70">
                        {item.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Flavor & Weight */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="custom-flavor"
                  className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/80 dark:text-[#F4E8D8]/85"
                >
                  {t.step2}
                </label>
                <select
                  id="custom-flavor"
                  value={flavor}
                  onChange={(e) => setFlavor(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-gold/40 bg-cream px-3.5 py-2.5 text-base text-espresso-deep focus:border-maroon focus:outline-none dark:border-gold/25 dark:bg-[#160E10] dark:text-[#F4E8D8] dark:focus:border-gold sm:text-sm"
                >
                  {CAKE_FLAVORS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/80 dark:text-[#F4E8D8]/85">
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
                          ? "border-maroon bg-maroon text-cream dark:border-gold dark:bg-gold dark:text-espresso-deep"
                          : "border-gold/40 bg-cream text-espresso-deep dark:border-gold/25 dark:bg-[#160E10] dark:text-[#F4E8D8]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Weight Pills */}
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/80 dark:text-[#F4E8D8]/85">
                {t.step4}
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {WEIGHT_OPTIONS.map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWeightKg(w)}
                    className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      weightKg === w
                        ? "bg-maroon text-cream dark:bg-gold dark:text-espresso-deep"
                        : "border border-gold/40 bg-cream text-espresso-deep hover:border-maroon dark:border-gold/25 dark:bg-[#160E10] dark:text-[#F4E8D8] dark:hover:border-gold"
                    }`}
                  >
                    {w} kg
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Shape & Frosting */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/80 dark:text-[#F4E8D8]/85">
                  {t.step5}
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {t.shapes.map((s, idx) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setShapeIndex(idx)}
                      className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                        shapeIndex === idx
                          ? "bg-maroon text-cream dark:bg-gold dark:text-espresso-deep"
                          : "border border-gold/40 bg-cream text-espresso-deep dark:border-gold/25 dark:bg-[#160E10] dark:text-[#F4E8D8]"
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
                  className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/80 dark:text-[#F4E8D8]/85"
                >
                  {t.step6}
                </label>
                <select
                  id="custom-frosting"
                  value={frostingIndex}
                  onChange={(e) => setFrostingIndex(Number(e.target.value))}
                  className="mt-2 w-full rounded-xl border border-gold/40 bg-cream px-3.5 py-2.5 text-base text-espresso-deep focus:border-maroon focus:outline-none dark:border-gold/25 dark:bg-[#160E10] dark:text-[#F4E8D8] dark:focus:border-gold sm:text-sm"
                >
                  {t.frostings.map((f, idx) => (
                    <option key={f} value={idx}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 7. Inscription & Theme Notes */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="custom-inscription"
                  className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/80 dark:text-[#F4E8D8]/85"
                >
                  {t.messageLabel}
                </label>
                <input
                  id="custom-inscription"
                  type="text"
                  value={inscription}
                  onChange={(e) => setInscription(e.target.value)}
                  placeholder={t.messagePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-gold/40 bg-cream px-3.5 py-2.5 text-base text-espresso-deep focus:border-maroon focus:outline-none dark:border-gold/25 dark:bg-[#160E10] dark:text-[#F4E8D8] dark:focus:border-gold sm:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-theme-notes"
                  className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/80 dark:text-[#F4E8D8]/85"
                >
                  {t.notesLabel}
                </label>
                <input
                  id="custom-theme-notes"
                  type="text"
                  value={themeNotes}
                  onChange={(e) => setThemeNotes(e.target.value)}
                  placeholder={t.notesPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-gold/40 bg-cream px-3.5 py-2.5 text-base text-espresso-deep focus:border-maroon focus:outline-none dark:border-gold/25 dark:bg-[#160E10] dark:text-[#F4E8D8] dark:focus:border-gold sm:text-sm"
                />
              </div>
            </div>
          </div>

          {/* Right: Live Summary Card & Order Buttons */}
          <div className="min-w-0 lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-gold/45 bg-maroon p-6 text-cream shadow-card dark:border-gold/25 dark:bg-[#1D070E] sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                {t.summaryEyebrow}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold">
                {activeOccasion.label}
              </h3>

              <ul className="mt-5 space-y-2.5 border-y border-cream/20 py-4 text-sm text-cream/90">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                  <span>{flavor}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                  <span>
                    {weightKg} kg, {isEggless ? t.eggless : t.classic}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                  <span>
                    {shape} ({t.shapeWord}), {frosting}
                  </span>
                </li>
                {inscription && (
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                    <span>
                      {t.messagePrefix}: &ldquo;{inscription}&rdquo;
                    </span>
                  </li>
                )}
              </ul>

              <div className="mt-5">
                <p className="text-xs uppercase tracking-wider text-cream/75">
                  {t.estimatedPrice}
                </p>
                <p className="mt-1 font-serif text-4xl font-semibold text-gold-light">
                  ₹{estimatedTotal}
                </p>
                <p className="mt-1 text-xs text-cream/75">
                  {t.depositNotePrefix} (₹{Math.round(estimatedTotal * 0.5)}){" "}
                  {t.depositNoteSuffix}
                </p>
              </div>

              <div className="mt-6 space-y-3">
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#1F6F4A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#18583A]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t.orderWhatsapp}
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleOpenOnlineCheckout}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-semibold text-maroon transition hover:bg-cream-dark"
                >
                  <CreditCard className="h-4 w-4" />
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
