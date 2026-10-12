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
    href: "/collection/solis-joaillerie/",
    imageSrc: "/images/shop_rings.jpg",
    tag: "SS26",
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
    tag: "Hot",
  },
  {
    id: "totes",
    label: "Canvas Totes",
    sublabel: "18oz Heavy Organic",
    href: "/category/canvas/",
    imageSrc: "/images/tote_hero.jpg",
    tag: "18oz",
  },
  {
    id: "gifting",
    label: "Corporate Gifting",
    sublabel: "Bespoke Suites",
    href: "/corporate-gifting",
    imageSrc: "/images/gifting_diwali.jpg",
    tag: "Diwali",
  },
  {
    id: "new-in",
    label: "The SS26 Drop",
    sublabel: "Latest Atelier Edit",
    href: "/collection/new-in/",
    imageSrc: "/images/hero_model_highres.jpg",
    tag: "New",
  },
];

// Full-screen Image Slides with Rich Editorial Typography
interface ImageSlide {
  id: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  cta?: string;
  objectPosition?: string;
}

const IMAGE_SLIDES: ImageSlide[] = [
  {
    id: "totes",
    imageSrc: "/images/tote_campaign_wide.jpg",
    imageAlt: "BAZZARO Archival Heavyweight Canvas Carryall",
    href: "/collection/archival-carry/",
    eyebrow: "SS26 ATELIER · 18OZ DUCK CANVAS",
    title: "Archival Heavyweight Carry",
    description: "Crafted from unbleached 18oz organic duck canvas with reinforced bridal stitching and solid brass hardware. Engineered for daily rotation.",
    cta: "Explore Carryalls",
    objectPosition: "object-[center_30%]",
  },
  {
    id: "joaillerie",
    imageSrc: "/images/joaillerie_campaign_wide.jpg",
    imageAlt: "BAZZARO Solis Joaillerie Molten Vermeil Collection",
    href: "/collection/solis-joaillerie/",
    eyebrow: "18K GOLD VERMEIL · THE SOLIS EDIT",
    title: "Sculpted in Liquid Vermeil",
    description: "Sensorial molten silhouettes dipped in 2.5µm thick 18K gold vermeil over recycled 925 sterling silver. Water-resistant and tarnish-free.",
    cta: "Shop Solis Joaillerie",
    objectPosition: "object-[center_20%]",
  },
  {
    id: "gifting",
    imageSrc: "/images/gifting_diwali.jpg",
    imageAlt: "BAZZARO Luxury Bespoke & Corporate Gifting Suite",
    href: "/corporate-gifting",
    eyebrow: "BESPOKE CURATIONS · FESTIVE & CORPORATE",
    title: "The Art of Bespoke Gifting",
    description: "Heirloom gift suites tailored for discerning celebrations. Personalized debossed leather wraps, brass keepsakes, and velvet coffrets.",
    cta: "Explore Bespoke Suites",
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
          SECTION 1: FULL-SCREEN HERO SLIDER (DIRECTLY AFTER HEADER)
          Full-viewport luxury campaign banner, edge-to-edge, continuous autoplay
         ========================================================================= */}
      <div
        className="w-full relative overflow-hidden bg-brand-espresso group"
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
        {/* Full Viewport Height */}
        <div className="relative w-full h-[calc(100vh-76px)] min-h-[540px] md:min-h-[640px] overflow-hidden">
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

                {/* Editorial Text Overlay */}
                {slide.title && (
                  <>
                    {/* Dual directional scrims to ensure maximum legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent pointer-events-none" />

                    <div className="absolute bottom-10 sm:bottom-14 md:bottom-20 left-5 sm:left-10 lg:left-16 z-10 max-w-xl lg:max-w-2xl pointer-events-none text-left">
                      {slide.eyebrow && (
                        <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-caramel animate-pulse" />
                          <p className="font-mono text-[9px] sm:text-[11px] md:text-xs uppercase tracking-[0.22em] text-[#FFF9EF]/90 font-medium">
                            {slide.eyebrow}
                          </p>
                        </div>
                      )}

                      <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-[#FFF9EF] leading-[1.08] mb-2 sm:mb-3 drop-shadow-sm">
                        {slide.title}
                      </h2>

                      {slide.description && (
                        <p className="text-xs sm:text-sm md:text-base text-[#FFF9EF]/85 leading-relaxed font-sans font-light max-w-lg mb-4 sm:mb-6 line-clamp-2 sm:line-clamp-none drop-shadow-xs">
                          {slide.description}
                        </p>
                      )}

                      {slide.cta && (
                        <div className="pt-1">
                          <span className="inline-flex items-center gap-2.5 px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-[#FFF9EF] text-[#2B211B] group-hover/slide:bg-white group-hover/slide:scale-105 transition-all duration-300 font-sans text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase shadow-lg shadow-black/25">
                            <span>{slide.cta}</span>
                            <span className="transition-transform duration-300 group-hover/slide:translate-x-1" aria-hidden="true">→</span>
                          </span>
                        </div>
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
          <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2 bg-black/35 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-white/15">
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

      {/* =========================================================================
          SECTION 2: MOBILE ONLY (< md) CIRCULAR STORY QUICK-NAV (BELOW SLIDER)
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
          TRUST ASSURANCE & VALUE PROPOSITION STRIP
         ========================================================================= */}
      <div className="w-full bg-[#FFFDF8] border-b border-[#EADFCF]/70 py-4 sm:py-5 px-4 sm:px-8 lg:px-14">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#EADFCF]/70">
          {TRUST_PERKS.map((perk, idx) => {
            const Icon = perk.icon;
            return (
              <div
                key={perk.title}
                className={`flex items-center gap-3 pt-3 sm:pt-0 ${
                  idx > 0 ? "sm:pl-6" : ""
                }`}
              >
                <div className="w-9 h-9 rounded-full bg-brand-sand/60 flex items-center justify-center flex-shrink-0 text-brand-cocoa border border-[#DCCDBB]/60">
                  <Icon size={17} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="micro-label text-[11px] font-semibold text-brand-espresso tracking-wider uppercase">
                    {perk.title}
                  </h4>
                  <p className="text-[10px] text-[#2B211B]/70 tracking-wide mt-0.5 line-clamp-1">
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
