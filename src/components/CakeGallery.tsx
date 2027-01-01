"use client";

import { useEffect, useState } from "react";
import {
  MessageCircle,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { RevealOnScroll } from "./RevealOnScroll";
import { AccentUnderline } from "./AccentUnderline";
import {
  PreorderModal,
  type CakeItem,
  type CheckoutSelection,
} from "./PreorderModal";
import {
  CustomizeCakeSection,
  type CustomCakeSelection,
} from "./CustomizeCakeSection";
import { CAKE_FLAVORS } from "@/lib/validations";
import { getWhatsAppHref } from "@/lib/constants";
import { COPY, useLanguage } from "@/lib/i18n";

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
}

interface CakeGalleryAndPreorderProps {
  categories: CategoryItem[];
  cakes: CakeItem[];
}

const CATEGORY_HI_LABELS: Record<string, { name: string; description: string }> = {
  "birthday-cakes": {
    name: "बर्थडे केक",
    description:
      "असली बटरक्रीम, बेल्जियन चॉकलेट और कस्टम मैसेज के साथ ताज़ा बने बर्थडे केक।",
  },
  "wedding-cakes": {
    name: "वेडिंग व एनिवर्सरी केक",
    description:
      "आपकी शादी और सालगिरह की थीम व फ्लेवर के अनुसार बने मल्टी-टियर केक।",
  },
  "photo-cakes": {
    name: "फोटो केक",
    description:
      "खास यादों के लिए ताज़ा क्रीम और ट्रफल बेस पर साफ एडबिल फोटो प्रिंट।",
  },
  "theme-cakes": {
    name: "थीम केक",
    description:
      "आपकी कहानी, पसंद और जश्न के हिसाब से कस्टम डिज़ाइन किए गए केक।",
  },
};

export function CakeGalleryAndPreorder({
  categories,
  cakes,
}: CakeGalleryAndPreorderProps) {
  const { lang } = useLanguage();
  const t = COPY[lang].gallery;

  const [activeCategorySlug, setActiveCategorySlug] = useState<string>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);
  const [checkoutSelection, setCheckoutSelection] = useState<CheckoutSelection>(
    {
      cakeId: cakes[0]?.id || "",
      flavor: CAKE_FLAVORS[0],
      weightKg: 1,
      isEggless: true,
      customMessage: "",
    }
  );

  const filteredCakes =
    activeCategorySlug === "all"
      ? cakes
      : cakes.filter((c) => c.category.slug === activeCategorySlug);

  useEffect(() => {
    if (zoomIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomIndex(null);
      } else if (e.key === "ArrowRight") {
        setZoomIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredCakes.length
        );
      } else if (e.key === "ArrowLeft") {
        setZoomIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredCakes.length) % filteredCakes.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomIndex, filteredCakes.length]);

  function handlePreorderCake(cake: CakeItem) {
    setCheckoutSelection({
      cakeId: cake.id,
      flavor: CAKE_FLAVORS[0],
      weightKg: 1,
      isEggless: true,
      customMessage: "",
    });
    setModalOpen(true);
  }

  function handleOpenCustomCheckout(selection: CustomCakeSelection) {
    setCheckoutSelection({
      cakeId: selection.cakeId || cakes[0]?.id || "",
      flavor: selection.flavor,
      weightKg: selection.weightKg,
      isEggless: selection.isEggless,
      customMessage: selection.customMessage,
      estimatedPriceOverride: selection.estimatedPriceOverride,
    });
    setModalOpen(true);
  }

  const getCategoryName = (slug: string, fallback: string) =>
    lang === "hi" ? CATEGORY_HI_LABELS[slug]?.name || fallback : fallback;

  const getCategoryDesc = (slug: string, fallback: string | null) =>
    lang === "hi"
      ? CATEGORY_HI_LABELS[slug]?.description || fallback
      : fallback;

  return (
    <>
      <section
        id="cakes"
        className="rounded-2xl border border-[#EFE1D5] bg-white p-4 shadow-card dark:border-gold/15 dark:bg-[#120E0B] sm:rounded-3xl sm:p-10 lg:p-12"
      >
        <div>
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className="inline-block">
                  <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-terracotta dark:text-gold sm:text-sm">
                    {t.eyebrow}
                  </p>
                  <AccentUnderline className="w-full max-w-[130px]" />
                </div>
                <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-tight text-maroon dark:text-gold-light sm:text-5xl">
                  {t.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-espresso-deep/80 dark:text-[#F4E8D8]/80">
                  {t.subtitle}
                </p>
              </div>
              <a
                href="#customize"
                className="inline-flex shrink-0 items-center justify-center rounded-full border border-maroon/40 px-5 py-2.5 text-sm font-medium text-maroon transition hover:bg-maroon hover:text-cream dark:border-gold/45 dark:text-gold-light dark:hover:bg-gold dark:hover:text-espresso-deep"
              >
                {t.customizeBtn}
              </a>
            </div>
          </RevealOnScroll>

          {/* 4 Editorial Full-Bleed Category Cards */}
          <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat, idx) => {
              const catName = getCategoryName(cat.slug, cat.name);
              const catDesc = getCategoryDesc(cat.slug, cat.description);
              const cakeCount = cakes.filter(
                (c) => c.category.slug === cat.slug
              ).length;
              const isSelected = activeCategorySlug === cat.slug;
              const countText =
                lang === "hi"
                  ? `${cakeCount} केक`
                  : `${cakeCount} ${cakeCount === 1 ? "Cake" : "Cakes"}`;

              return (
                <RevealOnScroll key={cat.id} delayMs={idx * 70}>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveCategorySlug((prev) =>
                        prev === cat.slug ? "all" : cat.slug
                      )
                    }
                    className={`group relative flex aspect-[4/4] w-full flex-col justify-end overflow-hidden rounded-2xl border text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card motion-reduce:transform-none motion-reduce:transition-none sm:aspect-[4/5] ${
                      isSelected
                        ? "border-maroon ring-2 ring-maroon ring-offset-2 ring-offset-white dark:border-gold dark:ring-gold dark:ring-offset-[#120E0B]"
                        : "border-[#EFE1D5] shadow-sm hover:border-gold/75 dark:border-gold/20"
                    }`}
                  >
                    {cat.imageUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={cat.imageUrl}
                        alt={`${catName} by PrayagiFood Cakes Prayagraj`}
                        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                      />
                    ) : (
                      <div className="absolute inset-0">
                        <ImagePlaceholder
                          imageUrl={null}
                          alt={`${catName} by PrayagiFood Cakes Prayagraj`}
                          label={`${catName} ${t.photoLabelSuffix}`}
                          hint={t.categoryHint}
                          aspectClass="h-full w-full rounded-none border-0"
                        />
                      </div>
                    )}

                    {/* Rich bottom gradient for legible text */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#180A0D]/90 via-[#180A0D]/35 to-transparent transition-opacity duration-300 group-hover:opacity-95"
                    />

                    {/* Top-right floating design count / active badge */}
                    <span
                      className={`absolute right-3 top-3 z-10 rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md transition ${
                        isSelected
                          ? "bg-gold text-espresso-deep shadow-sm"
                          : "border border-white/25 bg-black/45 text-cream"
                      }`}
                    >
                      {isSelected ? t.showing : countText}
                    </span>

                    {/* Bottom overlay copy */}
                    <div className="relative z-10 p-4 sm:p-5">
                      <h3 className="font-serif text-xl font-semibold text-white sm:text-2xl">
                        {catName}
                      </h3>
                      {catDesc && (
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-cream/85">
                          {catDesc}
                        </p>
                      )}
                    </div>
                  </button>
                </RevealOnScroll>
              );
            })}
          </div>

          {/* Filter pills */}
          <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 sm:mt-12 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <button
              type="button"
              onClick={() => setActiveCategorySlug("all")}
              className={`min-h-[40px] shrink-0 rounded-full px-4 py-2 text-xs font-medium transition ${
                activeCategorySlug === "all"
                  ? "bg-maroon text-cream dark:bg-gold dark:text-espresso-deep"
                  : "border border-gold/40 bg-cream-light text-espresso-deep hover:border-maroon dark:border-gold/25 dark:bg-[#23171A] dark:text-[#F4E8D8] dark:hover:border-gold"
              }`}
            >
              {t.allCakes} ({cakes.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategorySlug(cat.slug)}
                className={`min-h-[40px] shrink-0 rounded-full px-4 py-2 text-xs font-medium transition ${
                  activeCategorySlug === cat.slug
                    ? "bg-maroon text-cream dark:bg-gold dark:text-espresso-deep"
                    : "border border-gold/40 bg-cream-light text-espresso-deep hover:border-maroon dark:border-gold/25 dark:bg-[#23171A] dark:text-[#F4E8D8] dark:hover:border-gold"
                }`}
              >
                {getCategoryName(cat.slug, cat.name)}
              </button>
            ))}
          </div>

          {/* Cake Catalog Grid — Asymmetric Editorial Spotlight + Balanced Grid */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCakes.map((cake, idx) => {
              const waHref = getWhatsAppHref(
                `Namaste PrayagiFood Cakes! I'd like to order "${cake.name}" (₹${cake.price}/kg) in Prayagraj.`
              );
              const isSpotlight =
                idx === 0 &&
                activeCategorySlug === "all" &&
                filteredCakes.length === 8;

              return (
                <article
                  key={cake.id}
                  className={`group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#EFE1D5] bg-[#FFF8F2] p-3 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/80 hover:shadow-card motion-reduce:transform-none motion-reduce:transition-none dark:border-gold/15 dark:bg-[#18130F] dark:hover:border-gold/55 ${
                    isSpotlight
                      ? "sm:col-span-2 lg:grid lg:grid-cols-12 lg:gap-6 lg:p-4"
                      : ""
                  }`}
                >
                  {/* Inset rounded photo frame — click to zoom */}
                  <div
                    className={`relative overflow-hidden rounded-2xl bg-cream-dark dark:bg-[#201812] ${
                      isSpotlight
                        ? "aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:min-h-[300px]"
                        : "aspect-[4/3] w-full"
                    }`}
                  >
                    {cake.imageUrl ? (
                      <button
                        type="button"
                        onClick={() => setZoomIndex(idx)}
                        aria-label={`Zoom ${cake.name} photo`}
                        className="relative block h-full w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-maroon"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={cake.imageUrl}
                          alt={cake.name}
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                        />
                        <span className="pointer-events-none absolute left-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-cream opacity-90 backdrop-blur-sm transition sm:opacity-0 sm:group-hover:opacity-100">
                          <ZoomIn className="h-3.5 w-3.5 text-gold-light" />
                          <span>{lang === "hi" ? "बड़ा देखें" : "Zoom"}</span>
                        </span>
                      </button>
                    ) : (
                      <ImagePlaceholder
                        imageUrl={null}
                        alt={cake.name}
                        label={cake.name}
                        hint={t.cakeHint}
                        aspectClass="h-full w-full rounded-none border-0"
                      />
                    )}

                    {/* Subtle bottom vignette only under the price pill */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent"
                    />

                    <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-gold/40 bg-white/95 px-3.5 py-1 text-xs font-bold tracking-tight text-maroon shadow-md backdrop-blur-sm dark:border-gold/30 dark:bg-[#120E0B]/90 dark:text-gold-light">
                      ₹{cake.price}
                      {t.perKg}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div
                    className={`flex flex-1 flex-col justify-between px-2 pb-2 pt-4 ${
                      isSpotlight ? "lg:col-span-6 lg:px-2 lg:py-3" : ""
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider">
                        <span className="text-terracotta dark:text-gold">
                          {getCategoryName(
                            cake.category.slug,
                            cake.category.name
                          )}
                        </span>
                        {cake.isEgglessAvailable && (
                          <>
                            <span
                              aria-hidden="true"
                              className="text-gold-dark/60"
                            >
                              ·
                            </span>
                            <span className="text-gold-dark dark:text-gold-light">
                              {lang === "hi" ? "100% एगलेस" : "100% Eggless"}
                            </span>
                          </>
                        )}
                      </div>

                      <h3
                        className={`mt-1.5 font-serif font-semibold leading-snug text-espresso-deep dark:text-[#FFF9F0] ${
                          isSpotlight ? "text-2xl lg:text-3xl" : "text-xl"
                        }`}
                      >
                        {cake.name}
                      </h3>

                      {cake.description && (
                        <p
                          className={`mt-2 leading-relaxed text-espresso-deep/75 dark:text-[#F4E8D8]/75 ${
                            isSpotlight ? "text-sm lg:text-base" : "text-sm"
                          }`}
                        >
                          {cake.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-gold/20 pt-4 dark:border-gold/15">
                      <button
                        type="button"
                        onClick={() => handlePreorderCake(cake)}
                        className="min-h-[42px] flex-1 rounded-full bg-maroon px-4 py-2.5 text-center text-xs font-semibold text-cream transition hover:bg-maroon-dark dark:bg-gold dark:text-espresso-deep dark:hover:bg-gold-light"
                      >
                        {t.payOnline}
                      </button>
                      {waHref && (
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Order ${cake.name} on WhatsApp`}
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#E4CFC0] bg-[#FFF8F2] px-3.5 py-2.5 text-xs font-semibold text-maroon transition hover:bg-maroon hover:text-white dark:border-gold/30 dark:bg-[#201812] dark:text-gold-light dark:hover:bg-gold dark:hover:text-espresso-deep"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          {t.whatsapp}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CustomizeCakeSection
        cakes={cakes}
        onApplyToPreorder={handleOpenCustomCheckout}
      />

      <PreorderModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        cakes={cakes}
        selection={checkoutSelection}
      />

      {/* Photo Zoom Lightbox */}
      {zoomIndex !== null && filteredCakes[zoomIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={filteredCakes[zoomIndex].name}
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomIndex(null);
          }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
        >
          <div className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#EFE1D5] bg-white shadow-2xl dark:border-gold/25 dark:bg-[#120E0B]">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setZoomIndex(null)}
              aria-label="Close zoomed photo"
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-sm transition hover:bg-black/80"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Full uncropped photo area */}
            <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-[#140D10] p-2 sm:p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={filteredCakes[zoomIndex].imageUrl}
                alt={filteredCakes[zoomIndex].name}
                className="max-h-[65vh] w-auto max-w-full rounded-xl object-contain"
              />

              {filteredCakes.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous cake photo"
                    onClick={() =>
                      setZoomIndex(
                        (zoomIndex - 1 + filteredCakes.length) %
                          filteredCakes.length
                      )
                    }
                    className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/80"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next cake photo"
                    onClick={() =>
                      setZoomIndex((zoomIndex + 1) % filteredCakes.length)
                    }
                    className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/80"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Info & quick actions */}
            <div className="flex flex-col justify-between gap-4 border-t border-[#EFE1D5] bg-white p-4 dark:border-gold/15 dark:bg-[#120E0B] sm:flex-row sm:items-center sm:p-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-terracotta dark:text-gold">
                  <span>
                    {getCategoryName(
                      filteredCakes[zoomIndex].category.slug,
                      filteredCakes[zoomIndex].category.name
                    )}
                  </span>
                  <span>·</span>
                  <span className="text-maroon dark:text-gold-light">
                    ₹{filteredCakes[zoomIndex].price}
                    {t.perKg}
                  </span>
                </div>
                <h3 className="mt-1 font-serif text-xl font-semibold text-espresso-deep dark:text-white">
                  {filteredCakes[zoomIndex].name}
                </h3>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const chosen = filteredCakes[zoomIndex];
                    setZoomIndex(null);
                    handlePreorderCake(chosen);
                  }}
                  className="min-h-[42px] rounded-full bg-maroon px-5 py-2.5 text-xs font-semibold text-cream transition hover:bg-maroon-dark dark:bg-gold dark:text-espresso-deep dark:hover:bg-gold-light"
                >
                  {t.payOnline}
                </button>
                <a
                  href={
                    getWhatsAppHref(
                      `Namaste PrayagiFood Cakes! I'd like to order "${filteredCakes[zoomIndex].name}" (₹${filteredCakes[zoomIndex].price}/kg) in Prayagraj.`
                    ) || "#"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#E4CFC0] bg-[#FFF8F2] px-4 py-2.5 text-xs font-semibold text-maroon transition hover:bg-maroon hover:text-white dark:border-gold/30 dark:bg-[#201812] dark:text-gold-light dark:hover:bg-gold dark:hover:text-espresso-deep"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  {t.whatsapp}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
