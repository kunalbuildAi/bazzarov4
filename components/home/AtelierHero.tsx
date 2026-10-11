"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles, ShieldCheck, ChevronRight, Eye } from "lucide-react";

interface HeroTab {
  id: "joaillerie" | "totes" | "gifting";
  number: string;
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
    x: number; // percentage from left
    y: number; // percentage from top
    name: string;
    price: string;
    href: string;
  }[];
}

const HERO_TABS: HeroTab[] = [
  {
    id: "joaillerie",
    number: "01",
    badge: "18K Gold Vermeil · Joaillerie",
    titleLight: "Objects for",
    titleItalic: "Everyday Expression.",
    description:
      "Sculpted in liquid 18K vermeil over certified 925 silver. Handcrafted with stillness, tactile weight, and skin-friendly warmth.",
    primaryCta: { label: "Shop Joaillerie", href: "/collection/solis-joaillerie/" },
    secondaryCta: { label: "Explore Totes", href: "/collection/archival-carry/" },
    imageSrc: "/images/hero_model_2k.jpg",
    imageAlt: "BAZZARO Vermeil Joaillerie Editorial Close-Up",
    editionTag: "Wave Form Earring & Orbit Ring · Jaipur Lost-Wax Casting",
    hotspots: [
      {
        x: 32,
        y: 62,
        name: "Wave Form Earrings",
        price: "₹1,299",
        href: "/product/sculpted-drop-earrings/",
      },
      {
        x: 58,
        y: 82,
        name: "Orbit Ring (US 7)",
        price: "₹899",
        href: "/product/orbit-ring/",
      },
    ],
  },
  {
    id: "totes",
    number: "02",
    badge: "Archival Carry · 18oz Canvas",
    titleLight: "Artisan Canvas.",
    titleItalic: "Engineered to Endure.",
    description:
      "100% heavyweight GOTS-certified organic cotton duck. Hand-screenprinted botanical artwork, reinforced handles, and daily spaciousness.",
    primaryCta: { label: "Explore Tote Bags", href: "/collection/archival-carry/" },
    secondaryCta: { label: "View Collections", href: "/collections/" },
    imageSrc: "/images/tote_hero.jpg",
    imageAlt: "BAZZARO Archival Heavyweight Canvas Carryall",
    editionTag: "Everyday Carryall · 38 × 42 cm · Direct at ₹600",
    hotspots: [
      {
        x: 48,
        y: 60,
        name: "Archival Everyday Tote",
        price: "₹899",
        href: "/product/archival-everyday-tote/",
      },
    ],
  },
  {
    id: "gifting",
    number: "03",
    badge: "Diwali & Corporate Suites",
    titleLight: "Bespoke Gifting.",
    titleItalic: "Quiet Celebration.",
    description:
      "Rigid presentation coffrets, gold wax seals, personalized monogramming, and insured direct courier dispatch for cherished relationships.",
    primaryCta: { label: "Corporate Gifting", href: "/#corporate-gifting" },
    secondaryCta: { label: "Request Quotation", href: "/contact/" },
    imageSrc: "/images/gifting_diwali.jpg",
    imageAlt: "BAZZARO Luxury Festive Gifting Presentation Box",
    editionTag: "Keepsake Velvet Coffret · Bespoke Wax Seal Included",
    hotspots: [
      {
        x: 52,
        y: 50,
        name: "Solis Talisman Suite",
        price: "₹2,499",
        href: "/collection/gifting-editions/",
      },
    ],
  },
];

export function AtelierHero() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);
  const [autoplay, setAutoplay] = useState<boolean>(true);

  const current = HERO_TABS[activeTab];

  // Subtle auto-rotation every 7 seconds if user isn't hovering over hotspots
  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % HERO_TABS.length);
      setActiveHotspot(null);
    }, 7000);
    return () => clearInterval(interval);
  }, [autoplay]);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-brand-caramel"
      onMouseEnter={() => setAutoplay(false)}
      onMouseLeave={() => setAutoplay(true)}
    >
      <div className="relative w-full flex flex-col justify-between min-h-[90vh] lg:h-[calc(100vh-76px)] lg:min-h-[660px] lg:max-h-[920px]">
        {/* Main 44/56 Split Layout */}
        <div className="relative flex-1 flex flex-col-reverse lg:flex-row w-full h-full">
          {/* Left Editorial Brand & Story Field (42% - 44%) */}
          <div className="relative z-20 w-full lg:w-[44%] xl:w-[42%] flex flex-col justify-between px-6 sm:px-10 lg:pl-16 lg:pr-10 py-10 lg:py-12 bg-brand-caramel text-brand-ivory border-r border-ivory-15/60">
            {/* Top Brand & Category Switcher */}
            <div className="space-y-4">
              <div className="w-52 sm:w-60 md:w-64 select-none">
                <Image
                  alt="BAZZARO — UNIQUELY YOU"
                  className="w-full h-auto object-contain drop-shadow-sm"
                  priority
                  src="/images/bazzaro_logo_ivory_v2.png"
                  width={260}
                  height={93}
                />
              </div>

              {/* 3 Department Switcher Pills */}
              <div className="flex items-center gap-2 pt-2" role="tablist">
                {HERO_TABS.map((tab, idx) => {
                  const isActive = idx === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveTab(idx);
                        setActiveHotspot(null);
                      }}
                      className={`micro-label px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer flex items-center gap-1.5 text-[10px] sm:text-[11px] ${
                        isActive
                          ? "bg-brand-ivory text-brand-espresso font-semibold shadow-sm"
                          : "bg-black/10 text-brand-ivory/80 hover:bg-black/20 hover:text-white"
                      }`}
                    >
                      <span className="font-mono text-[9px] opacity-75">{tab.number}</span>
                      <span>{tab.id === "joaillerie" ? "Joaillerie" : tab.id === "totes" ? "Canvas Totes" : "Festive Gifting"}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Central Narrative Block */}
            <div className="my-8 lg:my-auto max-w-lg">
              {/* Category Eyebrow with Star */}
              <div className="inline-flex items-center gap-2 text-brand-canvas micro-label font-medium tracking-ultra mb-4">
                <Sparkles size={11} className="text-champagne shrink-0" />
                <span className="uppercase text-[11px]">{current.badge}</span>
              </div>

              {/* High-Fashion Editorial Headline */}
              <h1 className="font-editorial-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.02] tracking-tight text-brand-ivory mb-5 transition-opacity duration-300">
                {current.titleLight} <br />
                <span className="italic font-light text-brand-ivory/90">
                  {current.titleItalic}
                </span>
              </h1>

              {/* Restrained Editorial Body Copy */}
              <p className="text-brand-ivory/85 text-sm sm:text-base font-light tracking-wide leading-relaxed max-w-md mb-8 transition-opacity duration-300">
                {current.description}
              </p>

              {/* Editorial CTA Pair */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                <Link
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-ivory text-brand-espresso micro-label font-semibold tracking-widest2 hover:bg-white hover:shadow-md active:scale-[0.99] transition-all duration-200 text-center"
                  href={current.primaryCta.href}
                >
                  <span>{current.primaryCta.label}</span>
                  <ArrowUpRight size={14} />
                </Link>

                <Link
                  className="inline-flex items-center gap-2 micro-label text-brand-ivory font-light hover:text-white group transition-colors py-2 text-xs"
                  href={current.secondaryCta.href}
                >
                  <span className="border-b border-ivory-15 pb-0.5 group-hover:border-brand-ivory transition-colors">
                    {current.secondaryCta.label}
                  </span>
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    →
                  </span>
                </Link>
              </div>
            </div>

            {/* Hallmarks Trust Strip */}
            <div className="pt-6 border-t border-ivory-15/60 flex flex-wrap items-center gap-y-2 gap-x-5 text-brand-ivory/70 text-[10px] tracking-widest uppercase font-mono">
              <span className="flex items-center gap-1.5">
                <span className="text-champagne">✦</span>
                BIS Hallmarked
              </span>
              <span>·</span>
              <span>2.5µm 18K Vermeil</span>
              <span>·</span>
              <span>Insured Air Delivery</span>
            </div>
          </div>

          {/* Right Visual Frame (56% - 58%) with Interactive Shoppable Hotspots */}
          <div className="relative w-full lg:w-[56%] xl:w-[58%] h-[55vh] sm:h-[65vh] lg:h-full min-h-[420px] overflow-hidden bg-surface">
            {/* Image Layer with smooth fade on active tab */}
            {HERO_TABS.map((tab, idx) => (
              <div
                key={tab.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  idx === activeTab ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <Image
                  alt={tab.imageAlt}
                  src={tab.imageSrc}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center scale-[1.01] hover:scale-[1.02] transition-transform duration-1000 ease-out"
                />
                {/* Subtle Luxury Film Gradient Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent pointer-events-none" />
              </div>
            ))}

            {/* Interactive Shoppable Pulse Hotspots */}
            {current.hotspots?.map((spot, idx) => {
              const isOpen = activeHotspot === idx;
              return (
                <div
                  key={spot.name}
                  className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                >
                  {/* Glowing Pulse Button */}
                  <button
                    type="button"
                    onClick={() => setActiveHotspot(isOpen ? null : idx)}
                    onMouseEnter={() => setActiveHotspot(idx)}
                    aria-label={`Inspect ${spot.name}`}
                    className="relative flex items-center justify-center w-8 h-8 rounded-full bg-brand-ivory/95 text-brand-espresso shadow-lg hover:scale-110 active:scale-95 transition-transform cursor-pointer border border-brand-caramel/40"
                  >
                    <span className="absolute -inset-1.5 rounded-full bg-brand-ivory/40 animate-ping pointer-events-none" />
                    <span className="text-xs font-serif font-bold">✦</span>
                  </button>

                  {/* Tactile Hotspot Popover Card */}
                  {isOpen && (
                    <div className="absolute left-10 top-1/2 -translate-y-1/2 z-40 w-56 sm:w-64 bg-[#FFFDF8]/95 backdrop-blur-md rounded-xl p-4 shadow-2xl border border-line text-ink animate-in fade-in zoom-in-95 duration-200">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="micro-label text-brand-caramel text-[9px] uppercase tracking-wider block">
                            Atelier Selection
                          </span>
                          <h4 className="font-serif text-sm font-medium text-espresso mt-0.5 leading-snug">
                            {spot.name}
                          </h4>
                          <p className="font-mono text-xs text-brand-cocoa font-semibold mt-1">
                            {spot.price}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-line/60 flex items-center justify-between">
                        <Link
                          href={spot.href}
                          className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold text-brand-espresso hover:text-brand-caramel transition-colors"
                        >
                          <span>View Piece</span>
                          <ArrowUpRight size={12} />
                        </Link>
                        <span className="text-[10px] text-ink/50">Ready to Ship</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Bottom Inset Editorial Caption Card */}
            <div className="absolute bottom-6 left-6 right-6 sm:left-8 sm:right-auto sm:max-w-md z-20 pointer-events-none select-none">
              <div className="bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-2.5 text-brand-ivory shadow-lg inline-flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-champagne animate-pulse" />
                <div>
                  <p className="micro-label text-[10px] tracking-widest text-brand-ivory font-medium">
                    {current.editionTag}
                  </p>
                  <p className="text-[9px] text-brand-ivory/70 tracking-wider uppercase mt-0.5">
                    Curated Collection · Limited Batch Production
                  </p>
                </div>
              </div>
            </div>

            {/* Discrete Next/Prev Slide Chevrons for Quick Browsing */}
            <div className="absolute top-6 right-6 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveTab((prev) => (prev - 1 + HERO_TABS.length) % HERO_TABS.length);
                  setActiveHotspot(null);
                }}
                aria-label="Previous edition"
                className="w-8 h-8 rounded-full bg-black/30 backdrop-blur-md text-brand-ivory hover:bg-black/60 flex items-center justify-center transition-colors border border-white/20 cursor-pointer"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab((prev) => (prev + 1) % HERO_TABS.length);
                  setActiveHotspot(null);
                }}
                aria-label="Next edition"
                className="w-8 h-8 rounded-full bg-black/30 backdrop-blur-md text-brand-ivory hover:bg-black/60 flex items-center justify-center transition-colors border border-white/20 cursor-pointer"
              >
                ›
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Ticker Bar Across Full Screen */}
        <footer
          className="relative z-30 w-full px-6 sm:px-10 lg:px-16 py-3.5 border-t border-ivory-15 flex flex-col sm:flex-row items-center justify-between text-brand-ivory/80 text-[10px] sm:text-[11px] tracking-widest uppercase bg-brand-caramel/95"
          data-purpose="editorial-footer-bar"
        >
          <div className="flex items-center space-x-4 sm:space-x-6 mb-2 sm:mb-0">
            <span className="text-brand-ivory font-medium">Vol. 02 — Autumn / Winter</span>
            <span className="text-brand-ivory/30">•</span>
            <span className="hidden md:inline-block">Curated in Mumbai &amp; Paris</span>
          </div>

          <div className="flex items-center space-x-6">
            <span>Handcrafted in Limited Runs</span>
            <span className="text-brand-ivory/30">•</span>
            <Link
              className="text-brand-ivory hover:underline underline-offset-4 decoration-brand-ivory/50 flex items-center gap-1"
              href="/lookbook/"
            >
              <span>Explore Lookbook</span>
              <ArrowUpRight size={11} />
            </Link>
          </div>
        </footer>
      </div>
    </section>
  );
}
