"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { formatPrice } from "@/lib/format";


export interface ReelItem {
  id: string;
  title: string;
  author: string;
  views: string;
  duration: string;
  coverImage: string;
  badge: string;
  product: {
    slug: string;
    name: string;
    price: number;
    currency: string;
    image: string;
    category: string;
  };
}

export const REELS_DATA: ReelItem[] = [
  {
    id: "reel-1",
    title: "What fits inside the Botanical Canvas Tote? 16\" MacBook Pro, sketchpad & daily kit",
    author: "@bazzaro.studio",
    views: "142K",
    duration: "0:24",
    coverImage: "/images/products/botanical-blush-tote.jpg",
    badge: "Capacity Test",
    product: {
      slug: "botanical-blush-tote",
      name: "Botanical Canvas Tote",
      price: 600,
      currency: "INR",
      image: "/images/products/botanical-blush-tote.jpg",
      category: "Studio Art · Botanical",
    },
  },
  {
    id: "reel-2",
    title: "Screenprint Durability Check: Rosa Floral Tote after 20 washes",
    author: "@elena.studio",
    views: "98K",
    duration: "0:31",
    coverImage: "/images/products/rosa-floral-tote.jpg",
    badge: "Print Longevity",
    product: {
      slug: "rosa-floral-tote",
      name: "Rosa Floral Tote",
      price: 600,
      currency: "INR",
      image: "/images/products/rosa-floral-tote.jpg",
      category: "Studio Art · Floral",
    },
  },
  {
    id: "reel-3",
    title: "Everyday Errands & Cafe Run: Penguin Parade Tote in action",
    author: "@marcus.vance",
    views: "215K",
    duration: "0:45",
    coverImage: "/images/products/penguin-parade-tote.jpg",
    badge: "Daily Carry",
    product: {
      slug: "penguin-parade-tote",
      name: "Penguin Parade Tote",
      price: 600,
      currency: "INR",
      image: "/images/products/penguin-parade-tote.jpg",
      category: "Studio Art · Whimsical",
    },
  },
  {
    id: "reel-4",
    title: "Unboxing Anime Art Tote: High-def lineart and reinforced shoulder drop",
    author: "@clara.art",
    views: "184K",
    duration: "0:20",
    coverImage: "/images/products/anime-art-tote.jpg",
    badge: "Anime Edition",
    product: {
      slug: "anime-art-tote",
      name: "Anime Art Tote",
      price: 600,
      currency: "INR",
      image: "/images/products/anime-art-tote.jpg",
      category: "Studio Art · Anime",
    },
  },
  {
    id: "reel-5",
    title: "Vintage Rose Tote: 100% heavyweight 16oz cotton canvas load test",
    author: "@bazzaro.lab",
    views: "76K",
    duration: "0:28",
    coverImage: "/images/products/vintage-rose-tote.jpg",
    badge: "16oz Canvas",
    product: {
      slug: "vintage-rose-tote",
      name: "Vintage Rose Tote",
      price: 600,
      currency: "INR",
      image: "/images/products/vintage-rose-tote.jpg",
      category: "Studio Art · Heritage",
    },
  },
  {
    id: "reel-6",
    title: "Mindful Living: Be Kind Tote styling with linen trousers and sneakers",
    author: "@bazzaro.atelier",
    views: "63K",
    duration: "0:22",
    coverImage: "/images/products/be-kind-tote.jpg",
    badge: "Mindful Carry",
    product: {
      slug: "be-kind-tote",
      name: "Be Kind Tote",
      price: 600,
      currency: "INR",
      image: "/images/products/be-kind-tote.jpg",
      category: "Studio Art · Mindful",
    },
  },
];

export function ReelsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeReelIndex, setActiveReelIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const activeReel = activeReelIndex !== null ? REELS_DATA[activeReelIndex] : null;

  // Scroll carousel left/right
  const handleScroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = direction === "left" ? -360 : 360;
    scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  // Close player
  const closePlayer = useCallback(() => {
    setActiveReelIndex(null);
    setProgress(0);
    setIsPlaying(false);
  }, []);

  // Next / Previous Reel
  const nextReel = useCallback(() => {
    setActiveReelIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % REELS_DATA.length;
    });
    setProgress(0);
    setIsPlaying(true);
  }, []);

  const prevReel = useCallback(() => {
    setActiveReelIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + REELS_DATA.length) % REELS_DATA.length;
    });
    setProgress(0);
    setIsPlaying(true);
  }, []);

  // Keyboard navigation when modal is open
  useEffect(() => {
    if (activeReelIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePlayer();
      if (e.key === "ArrowRight") nextReel();
      if (e.key === "ArrowLeft") prevReel();
      if (e.key === " ") {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeReelIndex, closePlayer, nextReel, prevReel]);

  // Simulate video playback progress
  useEffect(() => {
    if (activeReelIndex === null || !isPlaying) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextReel();
          return 0;
        }
        return prev + 1.2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [activeReelIndex, isPlaying, nextReel]);

  return (
    <div className="relative">
      {/* Header controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest-plus text-red font-medium">
            <Sparkles size={13} className="text-red" />
            <span>Watch & Shop</span>
          </div>
          <h2
            id="heading-studio-reels"
            className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink mt-2 tracking-tight"
          >
            Reels in Motion
          </h2>
          <p className="mt-2 text-sm text-ink/70 max-w-lg">
            Capacity tests, screenprint durability, and real-world styling straight from our studio community. Every tote ₹600.
          </p>
        </div>

        {/* Desktop Carousel Controls */}
        <div className="hidden sm:flex items-center gap-2 self-end">
          <button
            onClick={() => handleScroll("left")}
            aria-label="Scroll reels left"
            className="w-10 h-10 rounded-full border border-ink/20 flex items-center justify-center text-ink hover:border-ink hover:bg-cream-dark transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => handleScroll("right")}
            aria-label="Scroll reels right"
            className="w-10 h-10 rounded-full border border-ink/20 flex items-center justify-center text-ink hover:border-ink hover:bg-cream-dark transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Horizontal Scrollable Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-5 sm:gap-6 overflow-x-auto pb-6 pt-2 scroll-smooth no-scrollbar snap-x snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {REELS_DATA.map((reel, idx) => (
          <div
            key={reel.id}
            className="flex-shrink-0 w-[260px] sm:w-[280px] md:w-[300px] snap-start"
          >
            <div className="group relative aspect-[9/16] rounded-brand overflow-hidden bg-cream-dark shadow-md transition-all duration-500 hover:shadow-2xl hover:-translate-y-1">
              {/* Background Cover Image */}
              <Image
                src={reel.coverImage}
                alt={reel.title}
                fill
                unoptimized
                sizes="(max-width: 640px) 260px, (max-width: 1024px) 280px, 300px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Cinematic Vignette Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/50 pointer-events-none" />

              {/* Top Bar: Badge & Handle */}
              <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between z-10">
                <span className="rounded-full bg-cream/90 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-medium tracking-wider uppercase text-ink">
                  {reel.badge}
                </span>
                <span className="text-[11px] font-medium text-cream/90 drop-shadow-sm">
                  {reel.duration}
                </span>
              </div>

              {/* Center Play Button Overlay */}
              <button
                onClick={() => {
                  setActiveReelIndex(idx);
                  setIsPlaying(true);
                }}
                aria-label={`Play reel: ${reel.title}`}
                className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-cream/30 backdrop-blur-md border border-cream/50 flex items-center justify-center text-cream shadow-lg group-hover:scale-110 group-hover:bg-cream group-hover:text-ink transition-all duration-300 z-10"
              >
                <Play size={20} className="translate-x-0.5 fill-current" />
              </button>

              {/* Bottom Content Area */}
              <div className="absolute bottom-3.5 inset-x-3.5 z-10 space-y-2.5">
                {/* Author & Views */}
                <div className="flex items-center justify-between text-[11px] text-cream/80 font-medium">
                  <span>{reel.author}</span>
                  <span className="text-cream/60">{reel.views} views</span>
                </div>

                {/* Reel Title */}
                <p className="text-xs sm:text-sm text-cream font-medium line-clamp-2 leading-snug drop-shadow-sm">
                  {reel.title}
                </p>

                {/* Tagged Product Pill (Shop This Look) */}
                <Link
                  href={`/products/${reel.product.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full bg-cream/95 backdrop-blur-md text-ink hover:bg-cream transition-colors group/pill shadow-md border border-cream/50"
                >
                  <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0 bg-cream-dark">
                    <Image
                      src={reel.product.image}
                      alt={reel.product.name}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-medium text-ink truncate leading-tight">
                      {reel.product.name}
                    </p>
                    <p className="text-[10px] text-ink/70 leading-tight">
                      {formatPrice(reel.product.price, reel.product.currency)}
                    </p>

                  </div>
                  <div className="w-5 h-5 rounded-full bg-ink/10 flex items-center justify-center group-hover/pill:bg-ink group-hover/pill:text-cream transition-colors flex-shrink-0">
                    <ArrowUpRight size={11} />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ============================================================
          INTERACTIVE FULL REEL MODAL (STORY PLAYER)
      ============================================================ */}
      {activeReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 backdrop-blur-md p-4 sm:p-6"
          onClick={closePlayer}
        >
          {/* Close button */}
          <button
            onClick={closePlayer}
            aria-label="Close reel player"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-cream/10 border border-cream/20 flex items-center justify-center text-cream hover:bg-cream hover:text-ink transition-colors z-50"
          >
            <X size={20} />
          </button>

          {/* Navigation Arrows (Desktop) */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevReel();
            }}
            aria-label="Previous reel"
            className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-cream/10 border border-cream/20 items-center justify-center text-cream hover:bg-cream hover:text-ink transition-colors z-50"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextReel();
            }}
            aria-label="Next reel"
            className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-cream/10 border border-cream/20 items-center justify-center text-cream hover:bg-cream hover:text-ink transition-colors z-50"
          >
            <ChevronRight size={22} />
          </button>

          {/* Container holding Reel player + Attached Product Drawer */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col md:flex-row items-center gap-4 sm:gap-6 max-h-[92vh] max-w-[850px] w-full justify-center"
          >
            {/* 9:16 Reel Player Frame */}
            <div className="relative w-full max-w-[360px] aspect-[9/16] max-h-[82vh] rounded-2xl overflow-hidden bg-black shadow-2xl border border-cream/15 flex-shrink-0">
              {/* Media image */}
              <Image
                src={activeReel.coverImage}
                alt={activeReel.title}
                fill
                priority
                className="object-cover select-none"
              />

              {/* Dark Vignettes */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/60 pointer-events-none" />

              {/* Top Progress bar */}
              <div className="absolute top-2.5 inset-x-3 z-30 flex gap-1">
                {REELS_DATA.map((_, i) => (
                  <div
                    key={i}
                    className="h-1 flex-1 bg-cream/30 rounded-full overflow-hidden"
                  >
                    <div
                      className={`h-full bg-cream transition-all duration-100 ${
                        i < (activeReelIndex ?? 0)
                          ? "w-full"
                          : i === activeReelIndex
                          ? "w-full"
                          : "w-0"
                      }`}
                      style={{
                        width:
                          i === activeReelIndex
                            ? `${progress}%`
                            : i < (activeReelIndex ?? 0)
                            ? "100%"
                            : "0%",
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Top Controls: Author & Audio toggle */}
              <div className="absolute top-6 inset-x-3.5 flex items-center justify-between z-30">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-red text-cream text-[11px] font-display flex items-center justify-center font-bold">
                    B
                  </div>
                  <div>
                    <span className="text-xs font-medium text-cream block leading-tight">
                      {activeReel.author}
                    </span>
                    <span className="text-[10px] text-cream/70 block leading-tight">
                      {activeReel.badge}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    aria-label={isMuted ? "Unmute" : "Mute"}
                    className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md text-cream flex items-center justify-center hover:bg-black/60 transition-colors"
                  >
                    {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                  </button>
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    aria-label={isPlaying ? "Pause" : "Play"}
                    className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md text-cream flex items-center justify-center hover:bg-black/60 transition-colors"
                  >
                    {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                  </button>
                </div>
              </div>

              {/* Bottom Reel Caption */}
              <div className="absolute bottom-4 inset-x-4 z-30 space-y-2">
                <p className="text-sm font-medium text-cream drop-shadow-md leading-snug">
                  {activeReel.title}
                </p>
                <div className="flex items-center gap-3 text-xs text-cream/70">
                  <span>{activeReel.views} views</span>
                  <span>•</span>
                  <span>Audio: Studio Ambience</span>
                </div>
              </div>
            </div>

            {/* Attached "Shop This Product" Drawer Card */}
            <div className="w-full max-w-[360px] md:max-w-[300px] bg-cream rounded-xl p-5 shadow-2xl border border-cream-dark flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-ink/10 mb-4">
                  <span className="text-[11px] uppercase tracking-widest-plus text-red font-medium flex items-center gap-1.5">
                    <ShoppingBag size={12} />
                    <span>Featured in Reel</span>
                  </span>
                  <span className="text-[10px] text-ink/60 uppercase tracking-wider">
                    In Stock
                  </span>
                </div>

                <div className="relative aspect-square w-full rounded-brand overflow-hidden bg-cream-dark mb-4 border border-ink/10">
                  <Image
                    src={activeReel.product.image}
                    alt={activeReel.product.name}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>

                <p className="text-[11px] uppercase tracking-wider text-ink/60 font-medium">
                  {activeReel.product.category}
                </p>
                <h3 className="font-display text-lg text-ink font-medium mt-0.5">
                  {activeReel.product.name}
                </h3>
                <p className="font-display text-base text-ink mt-1 font-semibold">
                  {formatPrice(activeReel.product.price, activeReel.product.currency)}
                </p>

              </div>

              <div className="mt-5 space-y-2">
                <Link
                  href={`/products/${activeReel.product.slug}`}
                  onClick={closePlayer}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-brand bg-ink text-cream text-xs uppercase font-medium tracking-widest hover:bg-ink/90 transition-colors shadow-sm"
                >
                  <span>View Product</span>
                  <ArrowUpRight size={14} />
                </Link>

                <p className="text-[10px] text-center text-ink/60">
                  Free domestic shipping & 30-day returns
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
