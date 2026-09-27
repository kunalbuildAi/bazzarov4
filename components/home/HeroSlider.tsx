"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/cn";

interface HeroSlide {
  id: string;
  number: string;
  eyebrow: string;
  titleLines: [string, string];
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  image: string;
  imageAlt: string;
  tabLabel: string;
  materialBadge: string;
  editorialNote: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: "essentials",
    number: "01",
    eyebrow: "BAZZARO Studio — Art You Carry",
    titleLines: ["Handcrafted Canvas.", "Direct at ₹600."],
    description:
      "100% heavyweight cotton canvas art-print totes. Cut, stitched, and screen-printed in small batches for effortless everyday utility.",
    primaryCta: { label: "Shop all totes (₹600)", href: "/shop/" },
    secondaryCta: { label: "New in", href: "/collection/new-in/" },
    image: "/images/hero/hero-atelier.jpg",
    imageAlt: "BAZZARO Studio Handcrafted Canvas Tote Editorial",
    tabLabel: "Studio Totes",
    materialBadge: "100% Heavyweight Cotton Canvas",
    editorialNote: "Every tote ₹600 · Compare at ₹1,200",
  },
  {
    id: "botanical",
    number: "02",
    eyebrow: "The Botanical Series",
    titleLines: ["Nature in ink.", "Bloom anywhere."],
    description:
      "Vintage roses, meadow wildflowers, and cottage bloom illustrations rendered on durable ecru cotton canvas.",
    primaryCta: { label: "Shop botanical floral", href: "/category/botanical-floral/" },
    secondaryCta: { label: "Botanical tote", href: "/product/botanical-blush-tote/" },
    image: "/images/hero/hero-botanical.jpg",
    imageAlt: "Vintage Botanical Canvas Tote in Parisian Studio",
    tabLabel: "Botanical & Floral",
    materialBadge: "Fade-Resistant Studio Print",
    editorialNote: "Spacious 38 × 40 cm · ₹600",
  },
  {
    id: "anime",
    number: "03",
    eyebrow: "Anime & Manga Editions",
    titleLines: ["Dynamic linework.", "Statement carry."],
    description:
      "Collector anime panels and manga storyboard prints on heavyweight canvas. Bold, graphic, and conversation-starting.",
    primaryCta: { label: "Shop anime & manga", href: "/category/anime-manga/" },
    secondaryCta: { label: "Anime art tote", href: "/product/anime-art-tote/" },
    image: "/images/hero/hero-anime.jpg",
    imageAlt: "Anime & Manga Edition Canvas Tote Bag Editorial",
    tabLabel: "Anime & Manga",
    materialBadge: "Archival Pigment Printing",
    editorialNote: "Reinforced shoulder drop · ₹600",
  },
  {
    id: "mindful",
    number: "04",
    eyebrow: "Mindful Statements & Illustrated",
    titleLines: ["Carry kindness.", "Carry joy."],
    description:
      "From Penguin Parade to Be Kind and We Are All One — uplifting illustrated art on natural ecru canvas.",
    primaryCta: { label: "Shop graphic prints", href: "/category/graphic-prints/" },
    secondaryCta: { label: "Be Kind tote", href: "/product/be-kind-tote/" },
    image: "/images/hero/hero-street.jpg",
    imageAlt: "Artisan Canvas Tote Bags Architectural Editorial",
    tabLabel: "Graphic & Art",
    materialBadge: "100% Natural Biodegradable Cotton",
    editorialNote: "Double-thick webbing · ₹600",
  },
];

const AUTOPLAY_INTERVAL = 6000;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const containerRef = useRef<HTMLElement>(null);

  // Check reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  // Autoplay timer
  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(goToNext, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, goToNext]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      goToPrev();
    } else if (e.key === "ArrowRight") {
      goToNext();
    }
  };

  const currentSlide = SLIDES[activeIndex];

  return (
    <section
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured collections"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative border-b border-ink/15 bg-cream focus:outline-none"
    >
      <div className="grid min-h-[580px] lg:h-[clamp(580px,calc(100svh-110px),760px)] lg:grid-cols-[1fr_1.1fr]">
        {/* Left Column: Editorial Copy & Direct CTAs */}
        <div className="flex flex-col justify-between px-6 py-8 sm:px-10 sm:py-10 md:px-12 lg:px-14 lg:py-12 xl:px-20">
          {/* Eyebrow & Headline group */}
          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-red animate-pulse" />
              <p
                key={`eyebrow-${currentSlide.id}`}
                className="text-[11px] font-medium uppercase tracking-[0.24em] text-ink/60 transition-opacity duration-300"
              >
                {currentSlide.eyebrow}
              </p>
            </div>

            <div className="relative overflow-hidden pt-1">
              <h1
                key={`title-${currentSlide.id}`}
                className="font-display text-[clamp(2.75rem,5.5vw,5.75rem)] leading-[0.88] tracking-[-0.05em] text-ink transition-all duration-500 animate-fadeIn"
              >
                <span>{currentSlide.titleLines[0]}</span>
                <br />
                <span className="italic font-normal text-ink/90">
                  {currentSlide.titleLines[1]}
                </span>
              </h1>
            </div>

            <p
              key={`desc-${currentSlide.id}`}
              className="max-w-md text-sm leading-relaxed text-ink/70 sm:text-base transition-opacity duration-500"
            >
              {currentSlide.description}
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={currentSlide.primaryCta.href}
                className="group inline-flex items-center gap-2.5 bg-ink px-6 py-3.5 text-[11px] font-medium uppercase tracking-widest-plus text-cream shadow-sm transition-all duration-300 hover:bg-red hover:shadow-md"
              >
                <span>{currentSlide.primaryCta.label}</span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <Link
                href={currentSlide.secondaryCta.href}
                className="link-underline text-[11px] font-medium uppercase tracking-widest-plus text-ink/80 hover:text-red transition-colors py-2"
              >
                {currentSlide.secondaryCta.label}
              </Link>
            </div>
          </div>

          {/* Bottom Tabs: Direct jump to collections */}
          <div className="mt-8 border-t border-ink/10 pt-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[10px] uppercase tracking-[0.2em] text-ink/50 font-medium">
                Collections
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[11px] tabular-nums font-mono text-ink/70">
                  {currentSlide.number} <span className="text-ink/30">/</span> 0{SLIDES.length}
                </span>
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
                  className="p-1 text-ink/60 hover:text-ink transition-colors rounded"
                >
                  {isPaused ? <Play size={13} /> : <Pause size={13} />}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-selected={isActive}
                    aria-label={`Go to slide ${idx + 1}: ${slide.tabLabel}`}
                    className={cn(
                      "group relative flex flex-col items-start p-2.5 text-left border transition-all duration-300 rounded-sm",
                      isActive
                        ? "border-ink bg-ink text-cream"
                        : "border-ink/15 bg-cream hover:border-ink/40 text-ink/75"
                    )}
                  >
                    {/* Active progress indicator line */}
                    {isActive && !isPaused && !prefersReducedMotion && (
                      <span
                        key={`bar-${slide.id}`}
                        className="absolute bottom-0 left-0 h-[2px] bg-red transition-all"
                        style={{
                          animation: `progress-fill ${AUTOPLAY_INTERVAL}ms linear forwards`,
                        }}
                      />
                    )}
                    <span
                      className={cn(
                        "text-[9px] uppercase tracking-[0.16em]",
                        isActive ? "text-cream/60" : "text-ink/45"
                      )}
                    >
                      {slide.number}
                    </span>
                    <span className="text-[11px] font-medium tracking-tight mt-0.5 truncate w-full">
                      {slide.tabLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Hero Visual Showcase */}
        <div className="relative min-h-[380px] sm:min-h-[460px] lg:min-h-full overflow-hidden bg-ink">
          {SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${slide.number} of ${SLIDES.length}: ${slide.tabLabel}`}
                className={cn(
                  "absolute inset-0 transition-opacity duration-700 ease-in-out",
                  isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                )}
              >
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  priority={idx === 0}
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className={cn(
                    "object-cover transition-transform duration-[7000ms] ease-out",
                    isActive ? "scale-105" : "scale-100"
                  )}
                />

                {/* Subtle vignette for contrast and depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-ink/30 via-transparent to-transparent pointer-events-none hidden lg:block" />

                {/* Slide contextual details pill */}
                <div className="absolute top-5 right-5 z-20 hidden sm:inline-flex items-center gap-2 rounded-full bg-cream/90 backdrop-blur-md px-3.5 py-1.5 text-[10px] font-medium tracking-wide text-ink shadow-sm border border-cream">
                  <span className="h-1.5 w-1.5 rounded-full bg-red" />
                  <span>{slide.materialBadge}</span>
                </div>
              </div>
            );
          })}

          {/* Floating Bottom Card: Editorial note + arrow controls */}
          <div className="absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-8 text-cream">
            <div className="space-y-1">
              <span className="inline-block text-[9px] font-mono uppercase tracking-[0.2em] text-cream/60">
                Craft Notes · {currentSlide.number}
              </span>
              <p className="max-w-[16rem] text-[12px] sm:text-sm font-medium tracking-wide text-cream/90">
                {currentSlide.editorialNote}
              </p>
            </div>

            {/* Prev / Next navigation arrows */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/30 bg-ink/40 backdrop-blur-md text-cream transition-all duration-200 hover:border-cream hover:bg-cream hover:text-ink active:scale-95"
              >
                <ChevronLeft size={18} strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/30 bg-ink/40 backdrop-blur-md text-cream transition-all duration-200 hover:border-cream hover:bg-cream hover:text-ink active:scale-95"
              >
                <ChevronRight size={18} strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Trust & Guarantee Banner */}
      <div className="grid border-t border-ink/15 text-[10px] font-medium uppercase tracking-[0.18em] text-ink/70 sm:grid-cols-3 bg-cream">
        <div className="flex items-center gap-3 border-b border-ink/15 px-6 py-4 sm:border-b-0 sm:border-r sm:px-10">
          <span className="h-1 w-1 rounded-full bg-ink/40" />
          <span>Thoughtful materials</span>
        </div>
        <div className="flex items-center gap-3 border-b border-ink/15 px-6 py-4 sm:border-b-0 sm:border-r sm:px-10">
          <span className="h-1 w-1 rounded-full bg-ink/40" />
          <span>Made for years, not seasons</span>
        </div>
        <div className="flex items-center gap-3 px-6 py-4 sm:px-10">
          <span className="h-1 w-1 rounded-full bg-ink/40" />
          <span>Complimentary delivery over ₹2,999</span>
        </div>

      </div>

      {/* Progress animation keyframe */}
      <style jsx>{`
        @keyframes progress-fill {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
