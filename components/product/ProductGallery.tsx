"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
  Sparkles,
  Rows,
  Square,
} from "lucide-react";
import { Product } from "@/lib/types";
import { cn } from "@/lib/cn";

export function ProductGallery({
  product,
  images = [],
}: {
  product: Product;
  images?: string[];
}) {
  const shots = images.length
    ? images.map((src, i) => ({
        src,
        label: `${product.name} — view ${i + 1}`,
        indexStr: String(i + 1).padStart(2, "0"),
      }))
    : [
        { src: null, label: `${product.name} — studio front`, indexStr: "01" },
        { src: null, label: `${product.name} — detail 2`, indexStr: "02" },
        { src: null, label: `${product.name} — detail 3`, indexStr: "03" },
      ];

  const [activeSlide, setActiveSlide] = useState(0);
  const [viewMode, setViewMode] = useState<"scroll" | "single">("scroll");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxZoom, setLightboxZoom] = useState(1);

  // Mobile carousel scroll tracker
  const mobileSliderRef = useRef<HTMLDivElement>(null);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxZoom(1);
    setLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    setLightboxZoom(1);
  }, []);

  // Keyboard navigation & body scroll lock for lightbox
  useEffect(() => {
    if (!lightboxOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") {
        setLightboxIndex((i) => Math.max(0, i - 1));
        setLightboxZoom(1);
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((i) => Math.min(shots.length - 1, i + 1));
        setLightboxZoom(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, closeLightbox, shots.length]);

  // Handle mobile horizontal scroll snapping updates
  const handleMobileScroll = () => {
    if (!mobileSliderRef.current) return;
    const { scrollLeft, clientWidth } = mobileSliderRef.current;
    if (clientWidth === 0) return;
    const newIndex = Math.round(scrollLeft / clientWidth);
    if (newIndex !== activeSlide && newIndex >= 0 && newIndex < shots.length) {
      setActiveSlide(newIndex);
    }
  };

  const scrollMobileTo = (index: number) => {
    if (!mobileSliderRef.current) return;
    mobileSliderRef.current.scrollTo({
      left: index * mobileSliderRef.current.clientWidth,
      behavior: "smooth",
    });
    setActiveSlide(index);
  };

  return (
    <div className="w-full">
      {/* ========================================================
          1. DESKTOP VIEW (lg+): Zara Signature Continuous Editorial Stack
          ======================================================== */}
      <div className="hidden lg:flex flex-col gap-5">
        {/* Zara View Switcher (Continuous Scroll vs Single View) */}
        <div className="flex items-center justify-between pb-1 text-ink/60">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono tracking-widest uppercase text-ink/50">
              Editorial Gallery
            </span>
            <span className="text-[10px] font-mono text-ink/30">/</span>
            <span className="text-[10px] font-mono tracking-widest uppercase text-ink/70">
              {shots.length} Images
            </span>
          </div>

          <div className="flex items-center rounded-full border border-ink/10 bg-cream/80 p-0.5 backdrop-blur-sm shadow-xs">
            <button
              type="button"
              onClick={() => setViewMode("scroll")}
              title="Continuous editorial scroll (Zara style)"
              className={cn(
                "flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all",
                viewMode === "scroll"
                  ? "bg-ink text-cream shadow-xs font-semibold"
                  : "text-ink/60 hover:text-ink"
              )}
            >
              <Rows size={11} />
              <span>Scroll</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("single")}
              title="Single focus image"
              className={cn(
                "flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all",
                viewMode === "single"
                  ? "bg-ink text-cream shadow-xs font-semibold"
                  : "text-ink/60 hover:text-ink"
              )}
            >
              <Square size={11} />
              <span>Slide</span>
            </button>
          </div>
        </div>

        {/* MODE A: Continuous Editorial Scroll (Zara Signature) */}
        {viewMode === "scroll" ? (
          <div className="flex flex-col gap-6">
            {shots.map((shot, i) => (
              <div
                key={`scroll-${shot.label}-${i}`}
                className="group relative w-full aspect-[2/3] rounded-brand overflow-hidden bg-ink/5 border border-ink/10 shadow-[0_6px_30px_rgba(20,18,15,0.04)] cursor-zoom-in select-none"
                onClick={() => openLightbox(i)}
              >
                {/* Floating Micro Meta */}
                <div className="absolute top-4 inset-x-4 z-10 flex items-center justify-between pointer-events-none">
                  {i === 0 ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream/90 backdrop-blur-md border border-ink/10 text-[9px] uppercase tracking-[0.2em] text-ink/80 font-medium shadow-xs">
                      <Sparkles size={11} className="text-red" />
                      <span>Studio Art Edition</span>
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono tracking-widest text-ink/50 bg-cream/80 backdrop-blur-sm px-2.5 py-0.5 rounded-full border border-ink/10">
                      {shot.indexStr} / {String(shots.length).padStart(2, "0")}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openLightbox(i);
                    }}
                    aria-label={`Expand shot ${i + 1}`}
                    className="size-8 rounded-full bg-cream/90 hover:bg-cream text-ink hover:text-red backdrop-blur-md border border-ink/10 flex items-center justify-center shadow-xs transition-all duration-200 group-hover:scale-105 pointer-events-auto"
                  >
                    <Maximize2 size={13} strokeWidth={1.75} />
                  </button>
                </div>

                {/* Full-bleed Photo with subtle luxury hover scale */}
                {shot.src ? (
                  <Image
                    src={shot.src}
                    alt={shot.label}
                    fill
                    priority={i === 0}
                    unoptimized
                    sizes="60vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-ink/40 gap-2">
                    <span className="font-display text-2xl">{product.name}</span>
                    <span className="text-xs uppercase tracking-widest">
                      Studio Artwork Stand-in
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          /* MODE B: Single Focus Slide (Zara Minimal Slider with Segmented Progress) */
          <div className="flex flex-col gap-4">
            <div className="group relative w-full aspect-[2/3] rounded-brand overflow-hidden bg-ink/5 border border-ink/10 shadow-[0_6px_30px_rgba(20,18,15,0.06)] select-none">
              {/* Full-bleed Photo */}
              {shots[activeSlide].src ? (
                <div
                  className="relative w-full h-full cursor-zoom-in"
                  onClick={() => openLightbox(activeSlide)}
                >
                  <Image
                    src={shots[activeSlide].src!}
                    alt={shots[activeSlide].label}
                    fill
                    priority
                    unoptimized
                    sizes="60vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-ink/40 gap-2">
                  <span className="font-display text-2xl">{product.name}</span>
                </div>
              )}

              {/* Navigation Arrows */}
              {activeSlide > 0 && (
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => setActiveSlide((s) => Math.max(0, s - 1))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 size-11 rounded-full bg-cream/90 hover:bg-cream text-ink hover:text-red backdrop-blur-md shadow-md border border-ink/10 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
                >
                  <ChevronLeft size={20} strokeWidth={1.5} />
                </button>
              )}

              {activeSlide < shots.length - 1 && (
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => setActiveSlide((s) => Math.min(shots.length - 1, s + 1))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 size-11 rounded-full bg-cream/90 hover:bg-cream text-ink hover:text-red backdrop-blur-md shadow-md border border-ink/10 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
                >
                  <ChevronRight size={20} strokeWidth={1.5} />
                </button>
              )}

              {/* Top Right Expand */}
              <button
                type="button"
                onClick={() => openLightbox(activeSlide)}
                aria-label="Expand image"
                className="absolute top-4 right-4 size-9 rounded-full bg-cream/90 hover:bg-cream text-ink hover:text-red backdrop-blur-md border border-ink/10 flex items-center justify-center shadow-xs transition-all duration-200 hover:scale-105"
              >
                <Maximize2 size={13} strokeWidth={1.75} />
              </button>
            </div>

            {/* Zara Minimal Segmented Progress Bar */}
            <div className="flex items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-2 flex-1">
                {shots.map((_, i) => (
                  <button
                    key={`dash-${i}`}
                    type="button"
                    aria-label={`Jump to shot ${i + 1}`}
                    onClick={() => setActiveSlide(i)}
                    className={cn(
                      "h-1 rounded-full transition-all duration-300 flex-1",
                      activeSlide === i
                        ? "bg-ink"
                        : "bg-ink/15 hover:bg-ink/35"
                    )}
                  />
                ))}
              </div>

              <span className="text-[10px] font-mono tracking-widest text-ink/60 uppercase shrink-0">
                {String(activeSlide + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================
          2. MOBILE VIEW (<lg): Zara Full-Bleed Swipe Carousel with Segmented Dash
          ======================================================== */}
      <div className="flex lg:hidden flex-col gap-3">
        {/* Full-bleed Horizontal Swipe Reel */}
        <div
          ref={mobileSliderRef}
          onScroll={handleMobileScroll}
          className="relative w-full aspect-[2/3] rounded-brand overflow-hidden flex snap-x snap-mandatory overflow-x-auto scrollbar-none bg-ink/5 border border-ink/10 shadow-[0_4px_20px_rgba(20,18,15,0.06)]"
        >
          {shots.map((shot, i) => (
            <div
              key={`mob-slide-${i}`}
              className="relative min-w-full h-full snap-center cursor-zoom-in"
              onClick={() => openLightbox(i)}
            >
              {shot.src ? (
                <Image
                  src={shot.src}
                  alt={shot.label}
                  fill
                  priority={i === 0}
                  unoptimized
                  sizes="100vw"
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-ink/40 gap-2">
                  <span className="font-display text-2xl">{product.name}</span>
                </div>
              )}
            </div>
          ))}

          {/* Top Overlays */}
          <div className="absolute top-3 inset-x-3 z-10 flex items-center justify-between pointer-events-none">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cream/90 backdrop-blur-md border border-ink/10 text-[9px] uppercase tracking-[0.16em] text-ink/80 font-medium">
              Studio Edition
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openLightbox(activeSlide);
              }}
              aria-label="Expand image"
              className="size-8 rounded-full bg-cream/90 text-ink backdrop-blur-md border border-ink/10 flex items-center justify-center pointer-events-auto"
            >
              <Maximize2 size={12} />
            </button>
          </div>
        </div>

        {/* Zara Signature Segmented Dash Progress Bar */}
        <div className="flex items-center justify-between gap-4 px-1 pt-1">
          <div className="flex items-center gap-1.5 flex-1">
            {shots.map((_, i) => (
              <button
                key={`mob-dash-${i}`}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => scrollMobileTo(i)}
                className={cn(
                  "h-1 rounded-full transition-all duration-300 flex-1",
                  activeSlide === i ? "bg-ink" : "bg-ink/20"
                )}
              />
            ))}
          </div>

          <span className="text-[10px] font-mono tracking-widest text-ink/60 uppercase shrink-0">
            {String(activeSlide + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* ========================================================
          3. FULLSCREEN HIGH-RES LIGHTBOX
          ======================================================== */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="High-resolution image viewer"
          className="fixed inset-0 z-[120] flex flex-col bg-[#0E0D0C]/95 backdrop-blur-2xl text-cream animate-in fade-in duration-200 select-none"
          onClick={closeLightbox}
        >
          {/* Header Bar */}
          <div
            className="flex items-center justify-between px-6 py-4 border-b border-cream/10 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="font-display text-lg tracking-wide">{product.name}</span>
              <span className="text-[11px] font-mono tracking-widest text-cream/50 uppercase">
                [{String(lightboxIndex + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}]
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-full border border-cream/20 bg-cream/5 p-0.5">
                <button
                  type="button"
                  onClick={() => setLightboxZoom((z) => Math.max(1, z - 0.5))}
                  disabled={lightboxZoom <= 1}
                  aria-label="Zoom out"
                  className="p-1.5 rounded-full text-cream/70 hover:text-cream disabled:opacity-30 transition-colors"
                >
                  <ZoomOut size={15} />
                </button>
                <span className="px-2 text-[11px] font-mono tabular-nums text-cream/80">
                  {Math.round(lightboxZoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxZoom((z) => Math.min(3, z + 0.5))}
                  disabled={lightboxZoom >= 3}
                  aria-label="Zoom in"
                  className="p-1.5 rounded-full text-cream/70 hover:text-cream disabled:opacity-30 transition-colors"
                >
                  <ZoomIn size={15} />
                </button>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close fullscreen lightbox"
                className="size-9 rounded-full bg-cream/10 hover:bg-cream/20 flex items-center justify-center text-cream transition-colors"
              >
                <X size={18} strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Main Inspection Stage */}
          <div
            className="relative flex-1 flex items-center justify-center p-4 md:p-10 overflow-hidden"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            {shots[lightboxIndex].src && (
              <div
                className={cn(
                  "relative max-h-[82vh] max-w-[85vw] transition-transform duration-200 ease-out",
                  lightboxZoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"
                )}
                style={{ transform: `scale(${lightboxZoom})` }}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxZoom((z) => (z > 1 ? 1 : 2));
                }}
              >
                <Image
                  src={shots[lightboxIndex].src!}
                  alt={shots[lightboxIndex].label}
                  width={1400}
                  height={2100}
                  unoptimized
                  priority
                  className="max-h-[82vh] w-auto object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
                />
              </div>
            )}

            {/* Left / Right Navigation */}
            {lightboxIndex > 0 && (
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((i) => Math.max(0, i - 1));
                  setLightboxZoom(1);
                }}
                className="absolute left-6 top-1/2 -translate-y-1/2 size-12 rounded-full bg-cream/10 hover:bg-cream/25 flex items-center justify-center text-cream transition-colors backdrop-blur-md border border-cream/10"
              >
                <ChevronLeft size={22} strokeWidth={1.5} />
              </button>
            )}

            {lightboxIndex < shots.length - 1 && (
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((i) => Math.min(shots.length - 1, i + 1));
                  setLightboxZoom(1);
                }}
                className="absolute right-6 top-1/2 -translate-y-1/2 size-12 rounded-full bg-cream/10 hover:bg-cream/25 flex items-center justify-center text-cream transition-colors backdrop-blur-md border border-cream/10"
              >
                <ChevronRight size={22} strokeWidth={1.5} />
              </button>
            )}
          </div>

          {/* Minimal Bottom Segment Indicator */}
          <div className="flex justify-center items-center gap-2 py-4 border-t border-cream/10 px-4 bg-[#0E0D0C]/80 shrink-0">
            {shots.map((_, i) => (
              <button
                key={`lb-dot-${i}`}
                type="button"
                aria-label={`Jump to image ${i + 1}`}
                onClick={() => {
                  setLightboxIndex(i);
                  setLightboxZoom(1);
                }}
                className={cn(
                  "h-1 rounded-full transition-all duration-200",
                  lightboxIndex === i ? "w-8 bg-cream" : "w-3 bg-cream/25 hover:bg-cream/50"
                )}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
