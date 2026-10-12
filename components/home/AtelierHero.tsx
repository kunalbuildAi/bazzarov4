"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Truck,
  ShieldCheck,
  Package,
  Award,
  Eye,
} from "lucide-react";

// 1. Stories-style circular quick-navigation categories (Direct Salty-style)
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

// 2. Main Full-Width Hero Carousel Slides (Salty-style cinematic banners)
interface HeroSlide {
  id: string;
  badge: string;
  titleLight: string;
  titleItalic: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  imageSrc: string;
  imageAlt: string;
  editionTag: string;
  hotspots?: {
    x: number;
    y: number;
    name: string;
    price: string;
    href: string;
  }[];
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "joaillerie",
    badge: "BEYOND ORDINARY · THE SS26 EDIT",
    titleLight: "Everyday Vermeil.",
    titleItalic: "Liquid Sculpted.",
    description:
      "Heavy 2.5µm 18K gold vermeil layered over certified 925 silver. Handcrafted with stillness, tactile weight, and daily skin-friendly warmth.",
    primaryCta: { label: "Shop Joaillerie", href: "/collection/solis-joaillerie/" },
    secondaryCta: { label: "View Collections", href: "/collections/" },
    imageSrc: "/images/hero_model_2k.jpg",
    imageAlt: "BAZZARO Vermeil Joaillerie Editorial Close-Up",
    editionTag: "Wave Form Earring & Orbit Ring · Jaipur Lost-Wax Casting",
    hotspots: [
      {
        x: 34,
        y: 62,
        name: "Wave Form Earrings",
        price: "₹1,299",
        href: "/product/sculpted-drop-earrings/",
      },
      {
        x: 60,
        y: 82,
        name: "Orbit Ring (US 7)",
        price: "₹899",
        href: "/product/orbit-ring/",
      },
    ],
  },
  {
    id: "totes",
    badge: "BEYOND ORDINARY · ARCHIVAL CARRY (18OZ)",
    titleLight: "Art You Carry.",
    titleItalic: "Built For Life.",
    description:
      "100% heavyweight GOTS-certified organic cotton duck. Reinforced handles, solid brass hardware, and internal utility compartments.",
    primaryCta: { label: "Shop Canvas Totes", href: "/collection/archival-carry/" },
    secondaryCta: { label: "Explore Lookbook", href: "/lookbook/" },
    imageSrc: "/images/tote_hero.jpg",
    imageAlt: "BAZZARO Archival Heavyweight Canvas Carryall",
    editionTag: "Everyday Carryall · 38 × 42 cm · Direct at ₹600",
    hotspots: [
      {
        x: 48,
        y: 58,
        name: "Archival Everyday Tote",
        price: "₹899",
        href: "/product/archival-everyday-tote/",
      },
    ],
  },
  {
    id: "gifting",
    badge: "BEYOND ORDINARY · BESPOKE GIFTING SUITE",
    titleLight: "Artisanal Gifting.",
    titleItalic: "Quiet Celebration.",
    description:
      "Rigid presentation coffrets, gold wax seals, personalized monogramming, and insured direct courier dispatch for cherished relationships.",
    primaryCta: { label: "Corporate Gifting", href: "/corporate-gifting" },
    secondaryCta: { label: "Request Quotation", href: "/corporate-gifting#quote-builder" },
    imageSrc: "/images/gifting_diwali.jpg",
    imageAlt: "BAZZARO Luxury Festive Gifting Presentation Box",
    editionTag: "Keepsake Velvet Coffret · Bespoke Wax Seal Included",
    hotspots: [
      {
        x: 52,
        y: 52,
        name: "Solis Talisman Suite",
        price: "Custom Tiers",
        href: "/#corporate-gifting",
      },
    ],
  },
];

// 3. Trust Assurance Badges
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
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    setActiveHotspot(null);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    setActiveHotspot(null);
  }, []);

  // Autoplay every 5.5 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section className="w-full bg-[#FFFDF8] text-brand-espresso select-none">
      {/* =========================================================================
          SECTION 1A: MOBILE ONLY (< md) CIRCULAR QUICK-NAV STRIP
          Silky smooth horizontal touch-scroll, zero ugly scrollbars, fixed widths.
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
                <div className="w-15 h-15 rounded-full p-[2px] bg-gradient-to-tr from-[#DCCDBB] via-[#F4EBE0] to-brand-caramel/40 group-hover:from-brand-caramel group-hover:to-champagne transition-all duration-300 shadow-sm">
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
          SECTION 1B: DESKTOP REDESIGN (>= md) ELEVATED ATELIER CATEGORY BAR
          Dedicated luxury 7-column grid showcase, balanced across full width,
          concentric gold halos, smooth hover lift, rich sublabels, zero scrolling.
         ========================================================================= */}
      <div className="hidden md:block w-full border-b border-[#EADFCF]/70 bg-[#FFFDF8] py-4.5 lg:py-6 px-4 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-7 gap-2 lg:gap-5 items-stretch">
            {CATEGORY_CIRCLES.map((cat) => (
              <Link
                key={cat.id}
                href={cat.href}
                className="group flex flex-col items-center justify-between text-center p-2 lg:p-3 rounded-2xl hover:bg-[#F9F3EA]/70 transition-all duration-300 cursor-pointer relative"
              >
                {/* Circular Portrait Frame with Concentric Gold Halo Ring */}
                <div className="relative mb-2.5">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full p-[2px] bg-gradient-to-tr from-[#DCCDBB] via-[#F4EBE0] to-brand-caramel/40 group-hover:from-brand-caramel group-hover:to-champagne transition-all duration-300 shadow-sm group-hover:shadow-[0_8px_20px_rgba(169,133,95,0.22)] group-hover:-translate-y-1 transform">
                    <div className="w-full h-full rounded-full overflow-hidden bg-brand-sand relative">
                      <Image
                        src={cat.imageSrc}
                        alt={cat.label}
                        width={84}
                        height={84}
                        className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-out"
                      />
                    </div>
                  </div>

                  {/* Micro Pill Badge */}
                  {cat.tag && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-brand-espresso text-brand-ivory font-mono text-[8px] lg:text-[8.5px] uppercase tracking-wider px-2 py-0.5 rounded-full font-semibold shadow-xs group-hover:bg-brand-cocoa transition-colors whitespace-nowrap">
                      {cat.tag}
                    </span>
                  )}
                </div>

                {/* Primary Category Label & Subtitle */}
                <div className="flex flex-col items-center">
                  <span className="font-serif text-[12px] lg:text-[13.5px] font-semibold tracking-wide text-brand-espresso group-hover:text-brand-cocoa transition-colors whitespace-nowrap">
                    {cat.label}
                  </span>
                  <span className="text-[9px] lg:text-[10px] font-mono uppercase tracking-wider text-muted/75 group-hover:text-brand-espresso/90 transition-colors whitespace-nowrap mt-0.5">
                    {cat.sublabel}
                  </span>
                </div>

                {/* Micro Animated Hover Accent Line */}
                <span className="w-0 group-hover:w-6 h-[1.5px] bg-brand-caramel transition-all duration-300 mt-2 opacity-0 group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* =========================================================================
          SECTION 2: FULL-WIDTH CINEMATIC HERO SLIDER (MAIN-BANNER)
         ========================================================================= */}
      <div
        className="w-full relative overflow-hidden bg-brand-espresso"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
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
        <div className="relative w-full h-[520px] sm:h-[580px] md:h-[640px] lg:h-[720px]">
          {/* Slide Background Images */}
          {HERO_SLIDES.map((item, idx) => (
            <div
              key={item.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={item.imageSrc}
                alt={item.imageAlt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover object-center scale-[1.01] transition-transform duration-1000 ease-out"
              />

              {/* Cinematic Luxury Dark Scrim Vignette for Pristine Typography Contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent pointer-events-none" />
            </div>
          ))}

          {/* Shoppable Hotspot Pulse Pins for active slide */}
          {slide.hotspots?.map((spot, idx) => {
            const isOpen = activeHotspot === idx;
            return (
              <div
                key={spot.name}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2 hidden sm:block"
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              >
                <button
                  type="button"
                  onClick={() => setActiveHotspot(isOpen ? null : idx)}
                  onMouseEnter={() => setActiveHotspot(idx)}
                  aria-label={`Inspect ${spot.name}`}
                  className="relative flex items-center justify-center w-8 h-8 rounded-full bg-brand-ivory text-brand-espresso shadow-lg hover:scale-110 active:scale-95 transition-transform cursor-pointer border border-brand-caramel/40"
                >
                  <span className="absolute -inset-1.5 rounded-full bg-brand-ivory/50 animate-ping pointer-events-none" />
                  <span className="text-xs font-serif font-bold">✦</span>
                </button>

                {isOpen && (
                  <div className="absolute left-10 top-1/2 -translate-y-1/2 w-56 bg-brand-espresso/95 backdrop-blur-md text-brand-ivory p-3.5 rounded-xl border border-white/20 shadow-2xl z-30 animate-fadeIn">
                    <p className="micro-label text-[9px] uppercase tracking-wider text-champagne">
                      Shoppable Piece
                    </p>
                    <p className="font-editorial-serif text-sm font-medium mt-1 leading-snug">
                      {spot.name}
                    </p>
                    <p className="font-mono text-xs text-brand-sand mt-0.5">{spot.price}</p>
                    <Link
                      href={spot.href}
                      className="mt-2.5 inline-flex items-center gap-1.5 text-[10px] micro-label tracking-widest text-brand-ivory bg-brand-caramel px-2.5 py-1 rounded hover:bg-champagne hover:text-brand-espresso transition-colors font-semibold"
                    >
                      <Eye size={11} />
                      <span>View Detail</span>
                    </Link>
                  </div>
                )}
              </div>
            );
          })}

          {/* Slide Content Overlay */}
          <div className="relative z-20 h-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col justify-end pb-12 sm:pb-16 lg:pb-20">
            <div className="max-w-xl text-brand-ivory space-y-4 sm:space-y-5 animate-fadeIn">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-brand-ivory micro-label text-[10px] sm:text-[11px] font-medium tracking-widest2">
                <Sparkles size={11} className="text-champagne shrink-0" />
                <span>{slide.badge}</span>
              </div>

              {/* Monumental Headline */}
              <h1 className="font-editorial-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.02] tracking-tight drop-shadow-md">
                {slide.titleLight} <br />
                <span className="italic font-light text-brand-ivory/95">{slide.titleItalic}</span>
              </h1>

              {/* Subtitle Body */}
              <p className="text-brand-ivory/85 text-sm sm:text-base font-light tracking-wide leading-relaxed max-w-lg drop-shadow-sm">
                {slide.description}
              </p>

              {/* Direct Action CTAs */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
                <Link
                  href={slide.primaryCta.href}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:px-8 sm:py-4 bg-brand-ivory text-brand-espresso micro-label font-semibold tracking-widest2 hover:bg-white hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 shadow-md text-xs sm:text-sm"
                >
                  <span>{slide.primaryCta.label}</span>
                  <ArrowUpRight size={14} />
                </Link>

                <Link
                  href={slide.secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-7 sm:py-4 bg-black/40 backdrop-blur-md text-brand-ivory border border-white/25 micro-label font-medium tracking-widest2 hover:bg-black/60 hover:text-white transition-all duration-200 text-xs sm:text-sm"
                >
                  <span>{slide.secondaryCta.label}</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Carousel Navigation Chevrons */}
          <div className="absolute inset-y-0 left-4 sm:left-6 flex items-center z-20 pointer-events-none">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="pointer-events-auto w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md text-brand-ivory flex items-center justify-center transition-all border border-white/20 cursor-pointer shadow-lg hover:scale-105 active:scale-95"
            >
              <ChevronLeft size={20} />
            </button>
          </div>

          <div className="absolute inset-y-0 right-4 sm:right-6 flex items-center z-20 pointer-events-none">
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="pointer-events-auto w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md text-brand-ivory flex items-center justify-center transition-all border border-white/20 cursor-pointer shadow-lg hover:scale-105 active:scale-95"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Carousel Bottom Pagination Dots / Pills */}
          <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
            {HERO_SLIDES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setCurrentSlide(idx);
                  setActiveHotspot(null);
                }}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  idx === currentSlide
                    ? "w-7 h-2 bg-brand-ivory shadow-xs"
                    : "w-2 h-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* =========================================================================
          SECTION 3: LUXURY ASSURANCE & TRUST STRIP (DIRECT BENEFIT STRIP)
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
