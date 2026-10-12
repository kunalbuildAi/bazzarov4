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
  Package,
  Award,
  Eye,
  Play,
  Pause,
} from "lucide-react";

// 1. Stories-style circular quick-navigation categories (Mobile only)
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

// 2. Main Full-Width Hero Carousel Slides (Haute-Couture D2C Style)
interface HeroSlide {
  id: string;
  tabTitle: string;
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
    tabTitle: "Solis Vermeil",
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
    tabTitle: "Archival Carry",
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
    tabTitle: "Bespoke Gifting",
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
        href: "/corporate-gifting",
      },
    ],
  },
  {
    id: "new-in",
    tabTitle: "The SS26 Drop",
    badge: "ATELIER SALON · SPRING / SUMMER 2026",
    titleLight: "Tactile Stillness.",
    titleItalic: "Modern Artifacts.",
    description:
      "Sculpted drops, molten bands, and organic talisman pendants designed for daily permanence. Crafted in limited atelier batches.",
    primaryCta: { label: "Explore The Drop", href: "/collection/new-in/" },
    secondaryCta: { label: "Read Monograph", href: "/lookbook/" },
    imageSrc: "/images/hero_model_highres.jpg",
    imageAlt: "BAZZARO Atelier SS26 High Jewelry Campaign",
    editionTag: "Editorial Campaign · Limited Batch Jaipur Castings",
    hotspots: [
      {
        x: 42,
        y: 50,
        name: "Solis Amulet",
        price: "₹1,499",
        href: "/product/solis-amulet/",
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
  const [progress, setProgress] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const duration = 5500; // 5.5 seconds per slide
  const stepMs = 50;

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
    setProgress(0);
    setActiveHotspot(null);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    setProgress(0);
    setActiveHotspot(null);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    setProgress(0);
    setActiveHotspot(null);
  }, []);

  // Smooth continuous progress timer
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextSlide();
          return 0;
        }
        return prev + (stepMs / duration) * 100;
      });
    }, stepMs);

    return () => clearInterval(interval);
  }, [isPaused, nextSlide, duration]);

  return (
    <section className="w-full bg-[#FFFDF8] text-brand-espresso select-none">
      {/* =========================================================================
          SECTION 1: MOBILE ONLY (< md) CIRCULAR QUICK-NAV STRIP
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
          SECTION 2: REDESIGNED FULL-SCREEN CINEMATIC SLIDER
          Real horizontal sliding track, segmented story progress bars,
          interactive shoppable hotspots, and high-fashion lighting.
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
        {/* Dynamic viewport container height */}
        <div className="relative w-full h-[580px] sm:h-[660px] md:h-[calc(100vh-76px)] min-h-[640px] lg:min-h-[720px] overflow-hidden">
          {/* Sliding Track with Momentum */}
          <div
            className="flex w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {HERO_SLIDES.map((item, idx) => {
              const isCurrent = idx === currentSlide;
              return (
                <div
                  key={item.id}
                  className="w-full h-full flex-shrink-0 relative overflow-hidden select-none"
                >
                  {/* High-Resolution Background Image with subtle Ken Burns zoom */}
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    priority={idx === 0}
                    sizes="100vw"
                    className={`object-cover object-center transition-transform duration-1000 ease-out ${
                      isCurrent ? "scale-105" : "scale-100"
                    }`}
                  />

                  {/* Luminous, High-Fashion Editorial Gradients */}
                  {/* Bottom Vignette for text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none" />
                  {/* Left Column Vignette for headline readability */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-transparent pointer-events-none" />

                  {/* Shoppable Hotspot Pins */}
                  {item.hotspots?.map((spot, spotIdx) => {
                    const isOpen = isCurrent && activeHotspot === spotIdx;
                    return (
                      <div
                        key={spot.name}
                        className="absolute z-20 -translate-x-1/2 -translate-y-1/2 hidden sm:block"
                        style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveHotspot(isOpen ? null : spotIdx)}
                          onMouseEnter={() => setActiveHotspot(spotIdx)}
                          aria-label={`Inspect ${spot.name}`}
                          className="relative flex items-center justify-center w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-brand-ivory text-brand-espresso shadow-lg hover:scale-110 active:scale-95 transition-transform cursor-pointer border border-brand-caramel/40"
                        >
                          <span className="absolute -inset-1.5 rounded-full bg-brand-ivory/50 animate-ping pointer-events-none" />
                          <span className="text-xs font-serif font-bold text-brand-espresso">✦</span>
                        </button>

                        {isOpen && (
                          <div className="absolute left-11 top-1/2 -translate-y-1/2 w-64 bg-brand-espresso/95 backdrop-blur-md text-brand-ivory p-4 rounded-xl border border-white/20 shadow-2xl z-30 animate-fadeIn">
                            <p className="micro-label text-[9px] uppercase tracking-wider text-champagne">
                              Shoppable Piece
                            </p>
                            <p className="font-editorial-serif text-sm lg:text-base font-medium mt-1 leading-snug">
                              {spot.name}
                            </p>
                            <p className="font-mono text-xs text-brand-sand mt-0.5">{spot.price}</p>
                            <Link
                              href={spot.href}
                              className="mt-3 inline-flex items-center gap-1.5 text-[10px] micro-label tracking-widest text-brand-ivory bg-brand-caramel px-3 py-1.5 rounded hover:bg-champagne hover:text-brand-espresso transition-colors font-semibold"
                            >
                              <Eye size={12} />
                              <span>View Piece Detail</span>
                            </Link>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* Slide Content Overlay */}
                  <div className="relative z-20 h-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col justify-end pb-24 sm:pb-28 lg:pb-34">
                    <div className="max-w-xl lg:max-w-2xl text-brand-ivory space-y-4 sm:space-y-6">
                      {/* Editorial Badge */}
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-brand-ivory micro-label text-[10px] sm:text-[11px] font-medium tracking-widest2">
                        <Sparkles size={12} className="text-champagne shrink-0" />
                        <span>{item.badge}</span>
                      </div>

                      {/* Monumental Headline */}
                      <h1 className="font-editorial-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-normal leading-[1.0] tracking-tight drop-shadow-md">
                        {item.titleLight} <br />
                        <span className="italic font-light text-brand-ivory/95">{item.titleItalic}</span>
                      </h1>

                      {/* Subtitle Body */}
                      <p className="text-brand-ivory/85 text-sm sm:text-base lg:text-lg font-light tracking-wide leading-relaxed max-w-xl drop-shadow-sm">
                        {item.description}
                      </p>

                      {/* Direct Action CTAs */}
                      <div className="flex flex-wrap items-center gap-3.5 sm:gap-5 pt-2 sm:pt-3">
                        <Link
                          href={item.primaryCta.href}
                          className="inline-flex items-center justify-center gap-2.5 px-8 py-4 sm:px-9 sm:py-4.5 bg-brand-ivory text-brand-espresso micro-label font-semibold tracking-widest2 hover:bg-white hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 shadow-xl text-xs sm:text-sm rounded-xs"
                        >
                          <span>{item.primaryCta.label}</span>
                          <ArrowUpRight size={15} />
                        </Link>

                        <Link
                          href={item.secondaryCta.href}
                          className="inline-flex items-center justify-center gap-2 px-7 py-4 sm:px-8 sm:py-4.5 bg-black/45 backdrop-blur-md text-brand-ivory border border-white/25 micro-label font-medium tracking-widest2 hover:bg-black/70 hover:text-white transition-all duration-200 text-xs sm:text-sm rounded-xs"
                        >
                          <span>{item.secondaryCta.label}</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Floating Chevrons (Left & Right) */}
          <div className="absolute inset-y-0 left-4 sm:left-8 flex items-center z-30 pointer-events-none">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="pointer-events-auto w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/40 hover:bg-black/80 backdrop-blur-md text-brand-ivory flex items-center justify-center transition-all border border-white/20 cursor-pointer shadow-xl hover:scale-110 active:scale-95"
            >
              <ChevronLeft size={22} />
            </button>
          </div>

          <div className="absolute inset-y-0 right-4 sm:right-8 flex items-center z-30 pointer-events-none">
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="pointer-events-auto w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/40 hover:bg-black/80 backdrop-blur-md text-brand-ivory flex items-center justify-center transition-all border border-white/20 cursor-pointer shadow-xl hover:scale-110 active:scale-95"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          {/* Bottom Segmented Story Navigation Bar (Modern Haute-Couture D2C Style) */}
          <div className="absolute bottom-4 sm:bottom-7 left-0 right-0 z-30 px-4 sm:px-8 lg:px-14 pointer-events-none">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 pointer-events-auto">
              {/* Story Tabs with Live Continuous Progress Indicators */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 flex-1">
                {HERO_SLIDES.map((item, idx) => {
                  const isActive = idx === currentSlide;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      className={`group text-left p-2 sm:p-2.5 rounded-xl transition-all duration-300 cursor-pointer backdrop-blur-md border ${
                        isActive
                          ? "bg-black/60 border-white/35 shadow-lg"
                          : "bg-black/30 border-white/15 hover:bg-black/50 hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className={`font-mono text-[9px] sm:text-[10px] font-semibold ${
                            isActive ? "text-champagne" : "text-white/60 group-hover:text-champagne"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`micro-label text-[8.5px] sm:text-[9.5px] uppercase tracking-wider truncate max-w-[110px] ${
                            isActive ? "text-white font-medium" : "text-white/70 group-hover:text-white"
                          }`}
                        >
                          {item.tabTitle}
                        </span>
                      </div>
                      {/* Smooth Progress Bar */}
                      <div className="w-full h-[2px] bg-white/20 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-champagne to-brand-ivory transition-all duration-75"
                          style={{
                            width: isActive ? `${progress}%` : idx < currentSlide ? "100%" : "0%",
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Autoplay Pause / Play Control Button */}
              <button
                type="button"
                onClick={() => setIsPaused(!isPaused)}
                aria-label={isPaused ? "Play slider" : "Pause slider"}
                className="hidden md:flex w-9 h-9 rounded-full bg-black/40 hover:bg-black/75 backdrop-blur-md text-white border border-white/20 items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95 shadow-md flex-shrink-0"
              >
                {isPaused ? (
                  <Play size={13} className="ml-0.5 text-champagne" />
                ) : (
                  <Pause size={13} className="text-champagne" />
                )}
              </button>
            </div>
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
