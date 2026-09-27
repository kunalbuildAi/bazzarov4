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
  Move,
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
        label: `${product.name} — ${i === 0 ? "front view" : `angle ${i + 1}`}`,
      }))
    : [
        { src: null, label: `${product.name} — studio front` },
        { src: null, label: `${product.name} — detail 2` },
        { src: null, label: `${product.name} — detail 3` },
        { src: null, label: `${product.name} — detail 4` },
      ];

  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxZoom, setLightboxZoom] = useState(1);
  const [isHoverZooming, setIsHoverZooming] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  // Touch gesture state for mobile swiping
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const mainStageRef = useRef<HTMLDivElement>(null);

  const canPrev = active > 0;
  const canNext = active < shots.length - 1;

  const go = useCallback(
    (delta: number) => {
      setActive((i) => Math.min(Math.max(0, i + delta), shots.length - 1));
      setIsHoverZooming(false);
    },
    [shots.length]
  );

  const openLightboxAt = (index: number) => {
    setActive(index);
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
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "+" || e.key === "=") {
        setLightboxZoom((z) => Math.min(z + 0.5, 3));
      }
      if (e.key === "-") {
        setLightboxZoom((z) => Math.max(z - 0.5, 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, closeLightbox, go]);

  // Mouse move handler for interactive canvas magnification lens
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mainStageRef.current) return;
    const rect = mainStageRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 45;
    if (distance > minSwipeDistance && canNext) {
      go(1);
    } else if (distance < -minSwipeDistance && canPrev) {
      go(-1);
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-4 lg:gap-6 items-start">
      {/* Thumbnail Filmstrip: Vertical on Desktop, Horizontal on Mobile */}
      {shots.length > 1 && (
        <div
          role="tablist"
          aria-label="Product thumbnail gallery"
          className="flex lg:flex-col gap-2.5 lg:gap-3 overflow-x-auto lg:overflow-y-auto w-full lg:w-22 shrink-0 py-1 scrollbar-none"
        >
          {shots.map((shot, i) => {
            const isSelected = active === i;
            return (
              <button
                key={`thumb-${shot.label}-${i}`}
                type="button"
                role="tab"
                id={`gallery-thumb-${i}`}
                aria-selected={isSelected}
                aria-controls="gallery-main-view"
                aria-label={`View shot ${i + 1} of ${shots.length}: ${shot.label}`}
                onClick={() => {
                  setActive(i);
                  setIsHoverZooming(false);
                }}
                className={cn(
                  "group relative shrink-0 aspect-[4/5] w-18 lg:w-22 rounded-brand overflow-hidden",
                  "bg-[#FAF8F5] border transition-all duration-200 text-left",
                  isSelected
                    ? "border-ink ring-2 ring-ink ring-offset-2 ring-offset-cream opacity-100 shadow-md scale-[1.02]"
                    : "border-ink/15 opacity-60 hover:opacity-100 hover:border-ink/40"
                )}
              >
                {shot.src ? (
                  <div className="relative w-full h-full p-1.5 flex items-center justify-center">
                    <Image
                      src={shot.src}
                      alt={shot.label}
                      fill
                      unoptimized
                      sizes="88px"
                      className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-ink/5 text-[9px] uppercase tracking-wider text-ink/40">
                    Shot {i + 1}
                  </div>
                )}
                {/* Index number badge */}
                <span className="absolute bottom-1 right-1 text-[9px] font-mono leading-none px-1 py-0.5 rounded bg-cream/90 text-ink/75 backdrop-blur-sm border border-ink/5">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Atelier Hero Stage */}
      <div className="relative flex-1 w-full flex flex-col">
        <div
          ref={mainStageRef}
          id="gallery-main-view"
          tabIndex={0}
          aria-label={`${shots[active].label} — Click to expand full screen, hover to zoom canvas`}
          className={cn(
            "group relative w-full aspect-[4/5] md:aspect-[5/6] lg:aspect-[4/5] rounded-brand overflow-hidden select-none",
            "bg-[#FAF8F5] border border-ink/10 shadow-[0_6px_30px_rgba(20,18,15,0.035)]",
            "flex items-center justify-center cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-red"
          )}
          onClick={() => openLightboxAt(active)}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHoverZooming(true)}
          onMouseLeave={() => setIsHoverZooming(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Subtle Ambient Atelier Paper Grid/Texture */}
          <div
            className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 50%, rgba(20,18,15,0.02) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Top Left Floating Studio Badge */}
          <div className="absolute top-4 left-4 z-10 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream/90 backdrop-blur-md border border-ink/10 text-[9px] uppercase tracking-[0.2em] text-ink/80 font-medium shadow-sm">
              <Sparkles size={11} className="text-red" />
              <span>Studio Art Edition</span>
            </span>
          </div>

          {/* Top Right Fullscreen Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openLightboxAt(active);
            }}
            aria-label="Expand image to fullscreen lightbox"
            className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cream/90 hover:bg-cream text-ink hover:text-red backdrop-blur-md border border-ink/10 shadow-sm transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <Maximize2 size={12} strokeWidth={1.75} />
            <span className="text-[10px] uppercase tracking-[0.16em] font-medium hidden sm:inline">
              Expand
            </span>
          </button>

          {/* Active Product Image with Interactive Hover Magnification */}
          <div
            style={{ viewTransitionName: `product-${product.slug}` }}
            className="relative w-full h-full flex items-center justify-center p-6 sm:p-8 md:p-10 lg:p-12"
          >
            {shots[active].src ? (
              <div
                className="relative w-full h-full flex items-center justify-center transition-transform duration-200 ease-out"
                style={{
                  transform: isHoverZooming ? "scale(1.75)" : "scale(1)",
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                  willChange: "transform",
                }}
              >
                <Image
                  src={shots[active].src!}
                  alt={shots[active].label}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-contain filter drop-shadow-[0_12px_24px_rgba(20,18,15,0.08)] pointer-events-none"
                />
              </div>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-ink/40 gap-2">
                <span className="font-display text-2xl">{product.name}</span>
                <span className="text-xs uppercase tracking-widest">
                  Studio Artwork Stand-in
                </span>
              </div>
            )}
          </div>

          {/* Floating Navigation Controls (Left/Right Frosted Circles) */}
          {canPrev && (
            <button
              type="button"
              aria-label="Previous product image"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-10 size-11 rounded-full bg-cream/90 hover:bg-cream text-ink hover:text-red backdrop-blur-md shadow-md border border-ink/10 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 opacity-0 group-hover:opacity-100 focus:opacity-100"
            >
              <ChevronLeft size={20} strokeWidth={1.5} />
            </button>
          )}

          {canNext && (
            <button
              type="button"
              aria-label="Next product image"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-10 size-11 rounded-full bg-cream/90 hover:bg-cream text-ink hover:text-red backdrop-blur-md shadow-md border border-ink/10 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 opacity-0 group-hover:opacity-100 focus:opacity-100"
            >
              <ChevronRight size={20} strokeWidth={1.5} />
            </button>
          )}

          {/* Floating Bottom Bar: Counter Capsule + Hover Hint */}
          <div className="absolute bottom-4 inset-x-4 z-10 flex items-center justify-between pointer-events-none">
            {/* View Counter Capsule */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream/90 backdrop-blur-md border border-ink/10 text-[10px] uppercase tracking-[0.18em] text-ink/75 font-mono shadow-sm">
              <span className="font-bold text-ink">{String(active + 1).padStart(2, "0")}</span>
              <span className="text-ink/30">/</span>
              <span>{String(shots.length).padStart(2, "0")}</span>
            </div>

            {/* Hover Canvas Inspection Cue (Desktop) */}
            <div className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream/80 backdrop-blur-md border border-ink/10 text-[10px] uppercase tracking-[0.14em] text-ink/60 transition-opacity duration-300 opacity-0 group-hover:opacity-100">
              <ZoomIn size={12} strokeWidth={1.75} className="text-red" />
              <span>Hover to inspect canvas</span>
            </div>
          </div>
        </div>

        {/* Mobile Swipe / Drag Visual Dot Indicators */}
        {shots.length > 1 && (
          <div className="flex lg:hidden items-center justify-center gap-1.5 mt-3">
            {shots.map((_, i) => (
              <button
                key={`dot-${i}`}
                type="button"
                aria-label={`Jump to image ${i + 1}`}
                onClick={() => setActive(i)}
                className={cn(
                  "h-1 rounded-full transition-all duration-300",
                  active === i ? "w-6 bg-ink" : "w-1.5 bg-ink/20 hover:bg-ink/40"
                )}
              />
            ))}
          </div>
        )}
      </div>

      {/* High-Resolution Fullscreen Atelier Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="High-resolution atelier image inspection"
          className="fixed inset-0 z-[120] flex flex-col bg-[#0E0D0C]/95 backdrop-blur-2xl text-cream animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          {/* Header Controls Bar */}
          <div
            className="flex items-center justify-between px-6 py-4 border-b border-cream/10 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="font-display text-xl tracking-wide">{product.name}</span>
              <span className="text-[11px] font-mono tracking-widest text-cream/50 uppercase">
                [{String(active + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}]
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Zoom In/Out Buttons */}
              <div className="flex items-center rounded-full border border-cream/20 bg-cream/5 p-0.5">
                <button
                  type="button"
                  onClick={() => setLightboxZoom((z) => Math.max(1, z - 0.5))}
                  disabled={lightboxZoom <= 1}
                  aria-label="Zoom out"
                  className="p-1.5 rounded-full text-cream/70 hover:text-cream disabled:opacity-30 disabled:hover:text-cream/70 transition-colors"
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
                  className="p-1.5 rounded-full text-cream/70 hover:text-cream disabled:opacity-30 disabled:hover:text-cream/70 transition-colors"
                >
                  <ZoomIn size={15} />
                </button>
              </div>

              {/* Close Button */}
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
            className="relative flex-1 flex items-center justify-center p-4 md:p-10 overflow-hidden select-none"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            {shots[active].src ? (
              <div
                className={cn(
                  "relative max-h-[82vh] max-w-[85vw] transition-transform duration-200 ease-out",
                  lightboxZoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"
                )}
                style={{
                  transform: `scale(${lightboxZoom})`,
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxZoom((z) => (z > 1 ? 1 : 2));
                }}
              >
                <Image
                  src={shots[active].src!}
                  alt={shots[active].label}
                  width={1400}
                  height={1750}
                  unoptimized
                  priority
                  className="max-h-[82vh] w-auto object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
                />
              </div>
            ) : (
              <div className="w-full max-w-md aspect-[3/4] bg-cream/5 border border-cream/20 flex items-center justify-center">
                <span className="text-xs uppercase tracking-widest text-cream/60">
                  {shots[active].label}
                </span>
              </div>
            )}

            {/* Navigation Arrows in Lightbox */}
            {canPrev && (
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                className="absolute left-6 top-1/2 -translate-y-1/2 size-12 rounded-full bg-cream/10 hover:bg-cream/25 flex items-center justify-center text-cream transition-colors backdrop-blur-md border border-cream/10"
              >
                <ChevronLeft size={22} strokeWidth={1.5} />
              </button>
            )}

            {canNext && (
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                className="absolute right-6 top-1/2 -translate-y-1/2 size-12 rounded-full bg-cream/10 hover:bg-cream/25 flex items-center justify-center text-cream transition-colors backdrop-blur-md border border-cream/10"
              >
                <ChevronRight size={22} strokeWidth={1.5} />
              </button>
            )}
          </div>

          {/* Bottom Thumbnails Filmstrip in Lightbox */}
          {shots.length > 1 && (
            <div
              className="flex justify-center gap-2.5 py-4 border-t border-cream/10 px-4 bg-[#0E0D0C]/80 overflow-x-auto shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              {shots.map((shot, i) => (
                <button
                  key={`lb-thumb-${i}`}
                  type="button"
                  aria-label={`Jump to image ${i + 1}`}
                  onClick={() => {
                    setActive(i);
                    setLightboxZoom(1);
                  }}
                  className={cn(
                    "relative size-14 rounded overflow-hidden border transition-all duration-200 shrink-0 bg-cream/5 p-1",
                    active === i
                      ? "border-cream ring-2 ring-cream/80 scale-105 opacity-100"
                      : "border-cream/20 opacity-50 hover:opacity-100"
                  )}
                >
                  {shot.src ? (
                    <Image
                      src={shot.src}
                      alt={shot.label}
                      fill
                      unoptimized
                      className="object-contain p-0.5"
                    />
                  ) : (
                    <div className="w-full h-full bg-cream/10" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
