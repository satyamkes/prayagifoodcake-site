"use client";

import {
  MapPin,
  Phone,
  Instagram,
  Youtube,
  CheckCircle2,
  ChefHat,
  MessageCircle,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { WhySangamStack } from "@/components/WhySangamStack";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { HeroCakeShowcase, type HeroCakeSlide } from "@/components/HeroCakeShowcase";
import { TypewriterHeadline } from "@/components/TypewriterHeadline";
import { CakeCursorEffect } from "@/components/CakeCursorEffect";
import { PageLoader } from "@/components/PageLoader";
import { CakeGalleryAndPreorder } from "@/components/CakeGallery";
import { PreorderStepCards } from "@/components/PreorderStepCards";
import { AccentUnderline } from "@/components/AccentUnderline";
import type { CakeItem } from "@/components/PreorderModal";
import {
  CONTACT_PHONE_DISPLAY,
  getWhatsAppHref,
  INSTAGRAM_HANDLE,
  INSTAGRAM_KITCHEN_HANDLE,
  INSTAGRAM_KITCHEN_URL,
  INSTAGRAM_URL,
  YOUTUBE_HANDLE,
  YOUTUBE_URL,
} from "@/lib/constants";
import { COPY, useLanguage } from "@/lib/i18n";

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
}

interface StorefrontPageProps {
  categories: CategoryItem[];
  cakes: CakeItem[];
  heroSlides: HeroCakeSlide[];
  chefImageUrl: string;
}

export function StorefrontPage({
  categories,
  cakes,
  heroSlides,
  chefImageUrl,
}: StorefrontPageProps) {
  const { lang } = useLanguage();
  const t = COPY[lang];
  const whatsappHref = getWhatsAppHref();

  return (
    <div className="min-h-screen bg-[#F7F2F4] pb-8 text-espresso-deep dark:bg-[#070507] dark:text-[#F7F1F3] sm:pb-12">
      <PageLoader />
      <CakeCursorEffect />
      <Navbar />

      <main className="mx-auto w-full max-w-6xl space-y-5 px-2.5 pt-3.5 sm:space-y-8 sm:px-6 sm:pt-6">
        {/* 2. HERO SECTION CONTAINER */}
        <section className="relative overflow-hidden rounded-2xl border border-[#EAE0E3] bg-white p-4 shadow-card dark:border-gold/15 dark:bg-[#0F0B0E] sm:rounded-3xl sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <RevealOnScroll>
                <div className="inline-block">
                  <p
                    className={`leading-snug text-terracotta dark:text-gold-light ${
                      lang === "en"
                        ? "font-calligraphy text-[1.3rem] tracking-[0.015em] sm:text-[1.55rem]"
                        : "font-serif text-lg font-medium tracking-wide sm:text-xl"
                    }`}
                  >
                    {t.hero.badge}
                  </p>
                  <AccentUnderline className="w-40 sm:w-48" />
                </div>
                <h1 className="mt-5 font-serif text-3xl font-semibold leading-[1.18] text-maroon dark:text-gold-light sm:mt-6 sm:text-5xl lg:text-[3.4rem]">
                  <TypewriterHeadline phrases={t.hero.headlines} />
                </h1>

                <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <a
                    href="#customize"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-maroon px-7 py-3.5 text-center text-sm font-semibold text-cream shadow-warm transition hover:bg-maroon-dark dark:bg-gold dark:text-espresso-deep dark:hover:bg-gold-light sm:w-auto"
                  >
                    {t.hero.ctaPreorder}
                  </a>
                  <a
                    href="#cakes"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-maroon/40 bg-cream-light px-7 py-3.5 text-center text-sm font-semibold text-maroon transition hover:border-maroon hover:bg-cream-dark dark:border-gold/40 dark:bg-[#24181B] dark:text-gold-light dark:hover:border-gold dark:hover:bg-[#312125] sm:w-auto"
                  >
                    {t.hero.ctaDesigns}
                  </a>
                  {whatsappHref && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#DEC8CE] bg-[#FCF4F6] px-5 py-3.5 text-sm font-semibold text-maroon transition hover:bg-maroon hover:text-white dark:border-gold/30 dark:bg-[#191216] dark:text-gold-light dark:hover:bg-gold dark:hover:text-espresso-deep sm:w-auto"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t.hero.whatsapp}
                    </a>
                  )}
                </div>

                {/* Stats Row */}
                <dl className="mt-10 grid grid-cols-1 gap-5 border-t border-gold/30 pt-7 dark:border-gold/20 sm:mt-12 sm:grid-cols-3 sm:gap-6 sm:pt-8">
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-espresso-deep/65 dark:text-[#F4E8D8]/65">
                      {t.hero.stat1Label}
                    </dt>
                    <dd className="mt-1 font-serif text-2xl font-semibold text-maroon dark:text-gold-light">
                      {t.hero.stat1Value}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-espresso-deep/65 dark:text-[#F4E8D8]/65">
                      {t.hero.stat2Label}
                    </dt>
                    <dd className="mt-1 font-serif text-2xl font-semibold text-maroon dark:text-gold-light">
                      {t.hero.stat2Value}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-espresso-deep/65 dark:text-[#F4E8D8]/65">
                      {t.hero.stat3Label}
                    </dt>
                    <dd className="mt-1 font-serif text-2xl font-semibold text-maroon dark:text-gold-light">
                      {t.hero.stat3Value}
                    </dd>
                  </div>
                </dl>
              </RevealOnScroll>
            </div>

            {/* Hero Signature Cake Interactive Showcase */}
            <div className="min-w-0 lg:col-span-5">
              <RevealOnScroll delayMs={120}>
                <HeroCakeShowcase slides={heroSlides} />
              </RevealOnScroll>
            </div>
          </div>
        </section>

        {/* 3. WHY PRAYAGIFOOD CAKES (Sticky Stacking Cards) */}
        <WhySangamStack />

        {/* 4. MEET THE CHEF */}
        <section id="chef">
          <RevealOnScroll>
            <div className="grid items-center gap-7 rounded-2xl border border-[#EAE0E3] bg-white p-4 shadow-card dark:border-gold/15 dark:bg-[#0F0B0E] sm:gap-12 sm:rounded-3xl sm:p-10 lg:grid-cols-12 lg:p-12">
                <div className="min-w-0 lg:col-span-5">
                  <ImagePlaceholder
                    imageUrl={chefImageUrl}
                    alt={`${t.chef.name}, ${t.brand}`}
                    label={t.chef.name}
                    hint="Chef portrait"
                    aspectClass="aspect-[4/5]"
                    objectPositionClass="object-top"
                  />
                </div>

                <div className="min-w-0 lg:col-span-7">
                  <div className="inline-block">
                    <div className="font-heading inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-terracotta dark:text-gold sm:text-sm">
                      <ChefHat className="h-4 w-4 text-maroon dark:text-gold" />
                      {t.chef.eyebrow}
                    </div>
                    <AccentUnderline className="w-full max-w-[140px]" />
                  </div>
                  <h2
                    className={`mt-3 leading-[1.18] text-maroon dark:text-gold-light ${
                      lang === "en"
                        ? "font-calligraphy text-3xl font-normal tracking-[0.01em] sm:text-4xl lg:text-[3rem]"
                        : "font-serif text-3xl font-semibold sm:text-4xl"
                    }`}
                  >
                    {t.chef.name}
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-espresso-deep/85 dark:text-[#F4E8D8]/85">
                    {t.chef.bio1}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-espresso-deep/80 dark:text-[#F4E8D8]/80">
                    {t.chef.bio2}
                  </p>

                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    {t.chef.points.map((point) => (
                      <div
                        key={point}
                        className="flex items-center gap-2.5 text-sm font-medium text-espresso-deep dark:text-[#F4E8D8]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-terracotta dark:text-gold" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  {/* Chef's YouTube & Instagram */}
                  <div className="mt-8 rounded-2xl border border-[#E8DCE0] bg-[#FCF8F9] p-5 dark:border-gold/15 dark:bg-[#151013]">
                    <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-terracotta dark:text-gold sm:text-sm">
                      {t.chef.kitchenLabel}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-espresso-deep/85 dark:text-[#F4E8D8]/85">
                      {t.chef.kitchenBio}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <a
                        href={YOUTUBE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#B91C1C] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#991B1B]"
                      >
                        <Youtube className="h-4 w-4" />
                        {t.chef.subscribeYt} ({YOUTUBE_HANDLE})
                      </a>
                      <a
                        href={INSTAGRAM_KITCHEN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-maroon/40 px-4 py-2 text-xs font-semibold text-maroon transition hover:bg-maroon hover:text-cream dark:border-gold/40 dark:text-gold-light dark:hover:bg-gold dark:hover:text-espresso-deep"
                      >
                        <Instagram className="h-3.5 w-3.5" />
                        @{INSTAGRAM_KITCHEN_HANDLE}
                      </a>
                      <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-maroon/40 px-4 py-2 text-xs font-semibold text-maroon transition hover:bg-maroon hover:text-cream dark:border-gold/40 dark:text-gold-light dark:hover:bg-gold dark:hover:text-espresso-deep"
                      >
                        <Instagram className="h-3.5 w-3.5" />
                        @{INSTAGRAM_HANDLE.replace(/^@/, "")}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
          </RevealOnScroll>
        </section>

        {/* 5. CAKE GALLERY + CUSTOMIZE + MODAL */}
        <CakeGalleryAndPreorder categories={categories} cakes={cakes} />

        {/* 6. HOW TO PREORDER (3 Steps) */}
        <section
          id="how-to-order"
          className="rounded-2xl border border-[#EAE0E3] bg-white p-4 shadow-card dark:border-gold/15 dark:bg-[#0F0B0E] sm:rounded-3xl sm:p-10 lg:p-12"
        >
          <div>
            <RevealOnScroll>
              <div className="max-w-2xl">
                <div className="inline-block">
                  <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-terracotta dark:text-gold sm:text-sm">
                    {t.steps.eyebrow}
                  </p>
                  <AccentUnderline className="w-full max-w-[145px]" />
                </div>
                <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-tight text-maroon dark:text-gold-light sm:text-5xl">
                  {t.steps.title}
                </h2>
              </div>
            </RevealOnScroll>

            <PreorderStepCards />
          </div>
        </section>

        {/* 7. DELIVERY & CONTACT */}
        <section
          id="contact"
          className="rounded-2xl border border-[#E4D1D7] bg-gradient-to-br from-[#FCF5F7] via-[#F9EEF1] to-[#F6EFE6] p-4 text-espresso-deep shadow-card dark:border-gold/20 dark:from-[#160E12] dark:via-[#120C10] dark:to-[#0C090B] dark:text-[#F7F1F3] sm:rounded-3xl sm:p-10 lg:p-12"
        >
          <div>
            <RevealOnScroll>
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                <div className="min-w-0 lg:col-span-6">
                  <div className="inline-block">
                    <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-terracotta dark:text-gold sm:text-sm">
                      {t.contact.eyebrow}
                    </p>
                    <AccentUnderline className="w-full max-w-[160px]" />
                  </div>
                  <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-tight text-maroon dark:text-gold-light sm:text-4xl">
                    {t.contact.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-espresso-deep/80 dark:text-[#F7F1F3]/80 sm:text-base">
                    {t.contact.subtitle}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {t.contact.areas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-[#E2CFD5] bg-white px-3.5 py-1.5 text-xs font-medium text-maroon shadow-sm dark:border-gold/25 dark:bg-white/[0.06] dark:text-[#F7F1F3]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-6">
                  <div className="rounded-2xl border border-[#E8DCE0] bg-white p-5 text-espresso-deep shadow-card dark:border-gold/20 dark:bg-[#0C090B] dark:text-[#F7F1F3] sm:rounded-3xl sm:p-9">
                    <h3 className="font-serif text-2xl font-semibold text-maroon dark:text-gold-light">
                      {t.contact.cardTitle}
                    </h3>

                    <dl className="mt-6 space-y-4 text-sm">
                      <div className="flex items-start gap-3">
                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-terracotta dark:text-gold" />
                        <div>
                          <dt className="text-xs font-semibold uppercase tracking-wider text-espresso-deep/65 dark:text-[#F4E8D8]/65">
                            {t.contact.phoneLabel}
                          </dt>
                          <dd className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-medium text-espresso-deep dark:text-[#F4E8D8]">
                            <a
                              href="tel:+918604047066"
                              className="text-maroon underline decoration-gold underline-offset-4 dark:text-gold-light"
                            >
                              {CONTACT_PHONE_DISPLAY}
                            </a>
                            {whatsappHref && (
                              <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-semibold text-terracotta hover:underline dark:text-gold-light"
                              >
                                {t.contact.chatWhatsapp}
                              </a>
                            )}
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta dark:text-gold" />
                        <div>
                          <dt className="text-xs font-semibold uppercase tracking-wider text-espresso-deep/65 dark:text-[#F4E8D8]/65">
                            {t.contact.locationLabel}
                          </dt>
                          <dd className="mt-0.5 font-medium text-espresso-deep dark:text-[#F4E8D8]">
                            {t.contact.locationValue}
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-terracotta dark:text-gold" />
                        <div>
                          <dt className="text-xs font-semibold uppercase tracking-wider text-espresso-deep/65 dark:text-[#F4E8D8]/65">
                            {t.contact.instagramLabel}
                          </dt>
                          <dd className="mt-0.5 flex flex-wrap gap-x-4 gap-y-1 font-medium text-espresso-deep dark:text-[#F4E8D8]">
                            <a
                              href={INSTAGRAM_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-maroon underline decoration-gold underline-offset-4 dark:text-gold-light"
                            >
                              @{INSTAGRAM_HANDLE.replace(/^@/, "")}
                            </a>
                            <a
                              href={INSTAGRAM_KITCHEN_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-maroon underline decoration-gold underline-offset-4 dark:text-gold-light"
                            >
                              @{INSTAGRAM_KITCHEN_HANDLE}
                            </a>
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Youtube className="mt-0.5 h-4 w-4 shrink-0 text-terracotta dark:text-gold" />
                        <div>
                          <dt className="text-xs font-semibold uppercase tracking-wider text-espresso-deep/65 dark:text-[#F4E8D8]/65">
                            {t.contact.youtubeLabel}
                          </dt>
                          <dd className="mt-0.5 font-medium text-espresso-deep dark:text-[#F4E8D8]">
                            <a
                              href={YOUTUBE_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-maroon underline decoration-gold underline-offset-4 dark:text-gold-light"
                            >
                              {t.contact.youtubeName} ({YOUTUBE_HANDLE})
                            </a>
                          </dd>
                        </div>
                      </div>
                    </dl>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <a
                        href="#customize"
                        className="inline-flex flex-1 items-center justify-center rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-cream transition hover:bg-maroon-dark dark:bg-gold dark:text-espresso-deep dark:hover:bg-gold-light"
                      >
                        {t.contact.preorderBtn}
                      </a>
                      {whatsappHref && (
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-white transition hover:bg-terracotta-light dark:bg-[#9C4422] dark:hover:bg-[#B2512B]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          {t.hero.whatsapp}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer className="mx-auto mt-5 w-full max-w-6xl px-2.5 sm:mt-8 sm:px-6">
        <div className="flex flex-col gap-6 rounded-2xl border border-gold/25 bg-[#1B1115] p-5 text-cream shadow-card dark:border-gold/15 dark:bg-[#050304] sm:rounded-3xl sm:p-10">
          <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
            <div className="flex flex-col items-center gap-3.5 sm:flex-row sm:text-left">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/logo-seal.png"
                alt={`${t.brand} seal`}
                className="h-16 w-16 shrink-0 rounded-full shadow-sm sm:h-20 sm:w-20"
              />
              <div>
                <p className="font-serif text-xl font-semibold text-gold-light">
                  {t.brand}
                </p>
                <p className="mt-1 text-xs text-cream/75">{t.footer.tagline}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-cream/75">
              <a href="#cakes" className="hover:text-gold-light">
                {t.nav.cakes}
              </a>
              <a href="#customize" className="hover:text-gold-light">
                {t.nav.customize}
              </a>
              <a href="#chef" className="hover:text-gold-light">
                {t.nav.chef}
              </a>
              <a href="#contact" className="hover:text-gold-light">
                {t.nav.contact}
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-cream/15 pt-5 text-center text-xs text-cream/75 sm:flex-row sm:text-left">
            <p>{t.footer.followNote}</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-gold-light hover:underline"
              >
                <Youtube className="h-3.5 w-3.5" />
                {t.footer.youtube} ({YOUTUBE_HANDLE})
              </a>
              <a
                href={INSTAGRAM_KITCHEN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-gold-light hover:underline"
              >
                <Instagram className="h-3.5 w-3.5" />
                @{INSTAGRAM_KITCHEN_HANDLE}
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-gold-light hover:underline"
              >
                <Instagram className="h-3.5 w-3.5" />
                @{INSTAGRAM_HANDLE.replace(/^@/, "")}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
