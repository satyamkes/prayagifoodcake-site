"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { RevealOnScroll } from "./RevealOnScroll";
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
        className="rounded-2xl border border-gold/30 bg-white p-4 shadow-card dark:border-gold/15 dark:bg-[#0C090B] sm:rounded-3xl sm:p-10 lg:p-12"
      >
        <div>
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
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
              <a
                href="#customize"
                className="inline-flex shrink-0 items-center justify-center rounded-full border border-maroon/40 px-5 py-2.5 text-sm font-medium text-maroon transition hover:bg-maroon hover:text-cream dark:border-gold/45 dark:text-gold-light dark:hover:bg-gold dark:hover:text-espresso-deep"
              >
                {t.customizeBtn}
              </a>
            </div>
          </RevealOnScroll>

          {/* 4 Category Cards */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat, idx) => {
              const catName = getCategoryName(cat.slug, cat.name);
              const catDesc = getCategoryDesc(cat.slug, cat.description);
              return (
                <RevealOnScroll key={cat.id} delayMs={idx * 70}>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveCategorySlug((prev) =>
                        prev === cat.slug ? "all" : cat.slug
                      )
                    }
                    className={`group flex h-full w-full flex-col rounded-2xl border p-4 text-left transition ${
                      activeCategorySlug === cat.slug
                        ? "border-maroon bg-[#FDF9F3] shadow-warm ring-1 ring-maroon dark:border-gold dark:bg-[#171115] dark:ring-gold"
                        : "border-gold/30 bg-[#FDF9F3] hover:border-maroon/50 hover:shadow-warm dark:border-gold/15 dark:bg-[#120E11] dark:hover:border-gold/45"
                    }`}
                  >
                    <ImagePlaceholder
                      imageUrl={cat.imageUrl}
                      alt={`${catName} by PrayagiFood Cakes Prayagraj`}
                      label={`${catName} ${t.photoLabelSuffix}`}
                      hint={t.categoryHint}
                      aspectClass="aspect-[4/3]"
                    />
                    <div className="mt-4 flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-serif text-xl font-semibold text-maroon dark:text-gold-light">
                          {catName}
                        </h3>
                        <span className="text-xs font-medium text-terracotta dark:text-gold">
                          {activeCategorySlug === cat.slug
                            ? t.showing
                            : t.filter}
                        </span>
                      </div>
                      {catDesc && (
                        <p className="mt-2 text-xs leading-relaxed text-espresso-deep/75 dark:text-[#F4E8D8]/75">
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

          {/* Cake Catalog Grid */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCakes.map((cake) => {
              const waHref = getWhatsAppHref(
                `Namaste PrayagiFood Cakes! I'd like to order "${cake.name}" (₹${cake.price}/kg) in Prayagraj.`
              );
              return (
                <article
                  key={cake.id}
                  className="flex flex-col justify-between rounded-2xl border border-gold/30 bg-[#FDF9F3] p-5 shadow-sm transition hover:shadow-warm dark:border-gold/15 dark:bg-[#120E11]"
                >
                  <div>
                    <ImagePlaceholder
                      imageUrl={cake.imageUrl}
                      alt={cake.name}
                      label={cake.name}
                      hint={t.cakeHint}
                      aspectClass="aspect-[4/3]"
                    />
                    <div className="mt-4 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-terracotta dark:text-gold">
                          {getCategoryName(
                            cake.category.slug,
                            cake.category.name
                          )}
                        </p>
                        <h3 className="mt-1 font-serif text-xl font-semibold text-espresso-deep dark:text-[#FFF9F0]">
                          {cake.name}
                        </h3>
                      </div>
                      <span className="shrink-0 rounded-full bg-maroon/10 px-3 py-1 text-sm font-semibold text-maroon dark:bg-gold/15 dark:text-gold-light">
                        ₹{cake.price}
                        {t.perKg}
                      </span>
                    </div>
                    {cake.description && (
                      <p className="mt-2 text-sm leading-relaxed text-espresso-deep/75 dark:text-[#F4E8D8]/75">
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
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#1F6F4A]/40 px-3.5 py-2.5 text-xs font-semibold text-[#1F6F4A] transition hover:bg-[#1F6F4A] hover:text-white dark:border-emerald-400/40 dark:text-emerald-300 dark:hover:bg-emerald-600 dark:hover:text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        {t.whatsapp}
                      </a>
                    )}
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
    </>
  );
}
