"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Truck, Sparkles, Award, Package } from "lucide-react";

// Mobile-only circular category quick-navigation
interface CategoryCircle {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  imageSrc: string;
  tag?: string;
}

const CATEGORY_CIRCLES: CategoryCircle[] = [
  {
    id: "all-jewellery",
    label: "All Jewellery",
    sublabel: "18K Gold Vermeil",
    href: "/category/jewellery/",
    imageSrc: "/images/shop_rings.jpg",
    tag: "Gold",
  },
  {
    id: "earrings",
    label: "Earrings",
    sublabel: "Molten Drops",
    href: "/category/jewellery/earrings/",
    imageSrc: "/images/shop_earrings.jpg",
    tag: "Trending",
  },
  {
    id: "necklaces",
    label: "Necklaces",
    sublabel: "Liquid Pendants",
    href: "/category/jewellery/necklaces/",
    imageSrc: "/images/shop_pendants.jpg",
  },
  {
    id: "rings",
    label: "Rings",
    sublabel: "Sculpted Bands",
    href: "/category/jewellery/rings/",
    imageSrc: "/images/obsessions_orbit_ring_packshot.jpg",
    tag: "Popular",
  },
  {
    id: "totes",
    label: "Canvas Totes",
    sublabel: "18oz Heavy Duty",
    href: "/category/canvas/",
    imageSrc: "/images/tote_hero.jpg",
    tag: "18oz",
  },
  {
    id: "gifting",
    label: "Corporate Gifting",
    sublabel: "Custom Sets",
    href: "/corporate-gifting",
    imageSrc: "/images/gifting_diwali.jpg",
    tag: "Diwali",
  },
  {
    id: "new-in",
    label: "New Arrivals",
    sublabel: "Fresh Releases",
    href: "/collection/new-in/",
    imageSrc: "/images/hero_model_highres.jpg",
    tag: "New",
  },
];

// Image Slides matching user screenshot
interface ImageSlide {
  id: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  eyebrow?: string;
  title?: string;
  cta?: string;
  objectPosition?: string;
}

const IMAGE_SLIDES: ImageSlide[] = [
  {
    id: "totes",
    imageSrc: "/images/tote_campaign_wide.jpg",
    imageAlt: "BAZZARO Archival Heavyweight Canvas Carryall",
    href: "/collection/archival-carry/",
    eyebrow: "SS26 · 18OZ HEAVYWEIGHT CANVAS",
    title: "Archival Carry",
    cta: "EXPLORE COLLECTION",
    objectPosition: "object-[center_30%]",
  },
  {
    id: "joaillerie",
    imageSrc: "/images/joaillerie_campaign_wide.jpg",
    imageAlt: "BAZZARO Solis Joaillerie 18K Gold Vermeil",
    href: "/collection/solis-joaillerie/",
    eyebrow: "18K GOLD VERMEIL · SOLIS EDIT",
    title: "Solis Joaillerie",
    cta: "EXPLORE JEWELLERY",
    objectPosition: "object-[center_20%]",
  },
  {
    id: "gifting",
    imageSrc: "/images/gifting_diwali.jpg",
    imageAlt: "BAZZARO Luxury Bespoke & Corporate Gifting Suite",
    href: "/corporate-gifting",
    eyebrow: "BESPOKE & CORPORATE SUITE",
    title: "Art of Gifting",
    cta: "EXPLORE SUITES",
    objectPosition: "object-center",
  },
];

// Trust perks
const TRUST_PERKS = [
  {
    icon: Truck,
    title: "Insured Air Delivery",
    desc: "Free on orders over ₹999 across India",
  },
  {
    icon: Sparkles,
    title: "2.5µm 18K Gold Vermeil",
    desc: "Tarnish-resistant & skin friendly",
  },
  {
    icon: Award,
    title: "Direct Atelier Pricing",
    desc: "Zero luxury middleman markups",
  },
  {
    icon: Package,
    title: "Signature Keepsake Box",
    desc: "Velvet presentation coffret included",
  },
];

export function AtelierHero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % IMAGE_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + IMAGE_SLIDES.length) % IMAGE_SLIDES.length);
  }, []);

  // Continuous Autoplay every 4.5 seconds (always active, never freezes)
  useEffect(() => {
    const timer = setInterval(nextSlide, 4500);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="w-full bg-[#FFFDF8] text-brand-espresso select-none">
      {/* =========================================================================
          SECTION 1: MOBILE ONLY (< md) CIRCULAR STORY QUICK-NAV (ABOVE SLIDER)
         ========================================================================= */}
      <div className="md:hidden w-full border-b border-[#EADFCF]/70 bg-[#FFFDF8] py-2.5 px-3">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar scroll-smooth px-1">
          {CATEGORY_CIRCLES.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="flex flex-col items-center gap-1 group flex-shrink-0 cursor-pointer w-[68px]"
            >
              <div className="relative">
                <div className="w-[60px] h-[60px] rounded-full p-[2px] bg-gradient-to-tr from-[#DCCDBB] via-[#F4EBE0] to-brand-caramel/40 group-hover:from-brand-caramel group-hover:to-champagne transition-all duration-300 shadow-sm">
                  <div className="w-full h-full rounded-full overflow-hidden bg-brand-sand relative">
                    <Image
                      src={cat.imageSrc}
                      alt={cat.label}
                      width={60}
                      height={60}
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-out"
                    />
                  </div>
                </div>

                {cat.tag && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-brand-espresso text-brand-ivory font-mono text-[7.5px] uppercase tracking-wider px-1.5 py-0.2 rounded-full font-semibold shadow-xs whitespace-nowrap">
                    {cat.tag}
                  </span>
                )}
              </div>

              <span className="micro-label text-[10px] font-medium tracking-tight text-[#2B211B]/90 group-hover:text-brand-cocoa transition-colors text-center truncate max-w-[68px] mt-0.5">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* =========================================================================
          SECTION 2: HERO SLIDER (FRAMED WITH ELEGANT EDITORIAL PADDING)
          Exactly matching screenshot: rounded corners, proportional card height,
          clean editorial text with underline CTA link
         ========================================================================= */}
      <div className="w-full px-3 sm:px-6 lg:px-10 pt-2 sm:pt-4 pb-2 sm:pb-3">
        <div
          className="w-full relative overflow-hidden rounded-2xl sm:rounded-3xl bg-brand-espresso group shadow-sm border border-[#EADFCF]/70"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const diff = touchStartX.current - e.changedTouches[0].clientX;
            if (diff > 50) nextSlide();
            if (diff < -50) prevSlide();
            touchStartX.current = null;
          }}
        >
          {/* Perfectly proportioned banner height */}
          <div className="relative w-full h-[360px] sm:h-[420px] md:h-[480px] lg:h-[520px] overflow-hidden">
            {/* Sliding Image Track */}
            <div
              className="flex w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {IMAGE_SLIDES.map((slide, idx) => (
                <Link
                  key={slide.id}
                  href={slide.href}
                  aria-label={slide.imageAlt}
                  className="w-full h-full flex-shrink-0 relative block cursor-pointer select-none group/slide"
                >
                  <Image
                    src={slide.imageSrc}
                    alt={slide.imageAlt}
                    fill
                    priority={idx === 0}
                    sizes="100vw"
                    className={`object-cover ${slide.objectPosition || "object-center"}`}
                  />

                  {/* Minimal Editorial Text matching screenshot */}
                  {slide.title && (
                    <>
                      {/* Subtle lower gradient for effortless legibility */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

                      <div className="absolute bottom-6 sm:bottom-10 md:bottom-12 left-5 sm:left-8 lg:left-12 z-10 max-w-lg pointer-events-none text-left">
                        {slide.eyebrow && (
                          <p className="font-mono text-[8.5px] sm:text-[10px] md:text-[11px] uppercase tracking-[0.25em] text-[#FFF9EF]/90 mb-1 sm:mb-1.5 font-medium">
                            {slide.eyebrow}
                          </p>
                        )}
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-[#FFF9EF] leading-[1.05] mb-2 sm:mb-3">
                          {slide.title}
                        </h2>
                        {slide.cta && (
                          <span className="inline-flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-sans tracking-[0.2em] uppercase text-[#FFF9EF] border-b border-[#FFF9EF]/60 pb-0.5 sm:pb-1 transition-all group-hover/slide:border-[#FFF9EF] group-hover/slide:text-white">
                            <span>{slide.cta}</span>
                            <span className="transition-transform duration-300 group-hover/slide:translate-x-1" aria-hidden="true">→</span>
                          </span>
                        )}
                      </div>
                    </>
                  )}
                </Link>
              ))}
            </div>

            {/* Floating Chevrons (Desktop only, clearly visible and reactive) */}
            <div className="hidden md:flex absolute inset-y-0 left-6 items-center z-20 pointer-events-none opacity-70 group-hover:opacity-100 transition-opacity duration-300">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  prevSlide();
                }}
                aria-label="Previous slide"
                className="pointer-events-auto w-12 h-12 rounded-full bg-black/40 hover:bg-black/75 backdrop-blur-md text-white flex items-center justify-center transition-all border border-white/20 cursor-pointer shadow-lg hover:scale-105 active:scale-95"
              >
                <ChevronLeft size={22} />
              </button>
            </div>

            <div className="hidden md:flex absolute inset-y-0 right-6 items-center z-20 pointer-events-none opacity-70 group-hover:opacity-100 transition-opacity duration-300">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  nextSlide();
                }}
                aria-label="Next slide"
                className="pointer-events-auto w-12 h-12 rounded-full bg-black/40 hover:bg-black/75 backdrop-blur-md text-white flex items-center justify-center transition-all border border-white/20 cursor-pointer shadow-lg hover:scale-105 active:scale-95"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            {/* Minimalist Floating Bottom Progress Dots / Lines */}
            <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2 bg-black/35 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-white/15">
              {IMAGE_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`transition-all duration-300 rounded-full cursor-pointer ${
                    idx === currentSlide
                      ? "w-6 sm:w-8 h-1 sm:h-1.5 bg-brand-ivory shadow-xs"
                      : "w-1.5 sm:w-2 h-1 sm:h-1.5 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          TRUST ASSURANCE STRIP:
          - MOBILE (< md): Infinite seamless luxury marquee ticker
          - DESKTOP (>= md): Elegant 4-column divided assurance bar
         ========================================================================= */}
      {/* Mobile Marquee (< md) */}
      <div className="md:hidden w-full overflow-hidden border-b border-[#EADFCF]/60 bg-[#FFFDF8] py-2.5 select-none">
        <div className="marquee-track flex items-center">
          <div className="flex items-center shrink-0">
            {TRUST_PERKS.map((perk, idx) => {
              const Icon = perk.icon;
              return (
                <div key={idx} className="flex items-center gap-2 pr-6 shrink-0">
                  <div className="w-5 h-5 rounded-full bg-brand-sand/60 flex items-center justify-center text-brand-cocoa border border-[#DCCDBB]/60">
                    <Icon size={11} strokeWidth={1.5} />
                  </div>
                  <span className="font-sans text-[10px] font-semibold text-brand-espresso tracking-wider uppercase whitespace-nowrap">
                    {perk.title}
                  </span>
                  <span className="text-[9px] text-[#2B211B]/60 whitespace-nowrap">
                    · {perk.desc}
                  </span>
                  <span className="text-citrus-lime text-[9px] ml-4 select-none">✦</span>
                </div>
              );
            })}
          </div>
          <div className="flex items-center shrink-0" aria-hidden="true">
            {TRUST_PERKS.map((perk, idx) => {
              const Icon = perk.icon;
              return (
                <div key={`dup-${idx}`} className="flex items-center gap-2 pr-6 shrink-0">
                  <div className="w-5 h-5 rounded-full bg-brand-sand/60 flex items-center justify-center text-brand-cocoa border border-[#DCCDBB]/60">
                    <Icon size={11} strokeWidth={1.5} />
                  </div>
                  <span className="font-sans text-[10px] font-semibold text-brand-espresso tracking-wider uppercase whitespace-nowrap">
                    {perk.title}
                  </span>
                  <span className="text-[9px] text-[#2B211B]/60 whitespace-nowrap">
                    · {perk.desc}
                  </span>
                  <span className="text-citrus-lime text-[9px] ml-4 select-none">✦</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop 4-Column Grid (>= md) */}
      <div className="hidden md:block w-full bg-[#FFFDF8] border-b border-[#EADFCF]/70 py-4 px-6 lg:px-14">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-6 divide-x divide-[#EADFCF]/70">
          {TRUST_PERKS.map((perk, idx) => {
            const Icon = perk.icon;
            return (
              <div
                key={perk.title}
                className={`flex items-center gap-3 ${idx > 0 ? "pl-6" : ""}`}
              >
                <div className="w-8 h-8 rounded-full bg-brand-sand/60 flex items-center justify-center flex-shrink-0 text-brand-cocoa border border-[#DCCDBB]/60">
                  <Icon size={15} strokeWidth={1.5} />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="micro-label text-[11px] font-semibold text-brand-espresso tracking-wider uppercase truncate">
                    {perk.title}
                  </h4>
                  <p className="text-[10px] text-[#2B211B]/70 tracking-wide mt-0.5 truncate">
                    {perk.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
