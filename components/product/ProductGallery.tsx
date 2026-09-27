"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Product } from "@/lib/types";
import { cn } from "@/lib/cn";

// Local photos (resolved server-side and passed in) replace the generated
// shots. `images[0]` is the primary shot; the rest fill the gallery.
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
        label: `${product.name} — ${i === 0 ? "front" : `view ${i + 1}`}`,
        tone: product.imageTone,
      }))
    : ([
        { src: null, label: `${product.name} — front`, tone: product.imageTone },
        {
          src: null,
          label: `${product.name} — view 2`,
          tone: product.imageTone === "cream" ? "black" : "cream",
        },
        { src: null, label: `${product.name} — view 3`, tone: product.imageTone },
        {
          src: null,
          label: `${product.name} — view 4`,
          tone: product.imageTone === "cream" ? "black" : "cream",
        },
      ] as const);

  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const canPrev = active > 0;
  const canNext = active < shots.length - 1;

  const go = useCallback(
    (delta: number) => {
      setActive((i) => Math.min(Math.max(0, i + delta), shots.length - 1));
      setIsZoomed(false);
    },
    [shots.length]
  );

  const openLightboxAt = (index: number) => {
    setActive(index);
    setIsZoomed(false);
    setLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    setIsZoomed(false);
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
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, closeLightbox, go]);

  return (
    <div className="flex flex-col gap-3 md:gap-4">
      {/* Main Image Container */}
      <div className="group relative overflow-hidden bg-ink select-none">
        <div
          style={{ viewTransitionName: `product-${product.slug}` }}
          className="cursor-zoom-in"
          onClick={() => openLightboxAt(active)}
        >
          <PlaceholderImage
            label={shots[active].label}
            tone={shots[active].tone}
            aspect="portrait"
            src={shots[active].src ?? undefined}
            rounded={false}
            className="transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        </div>

        {/* Floating Zoom / Lightbox Trigger Button */}
        <button
          type="button"
          onClick={() => openLightboxAt(active)}
          aria-label="Expand image fullscreen"
          className="absolute right-4 top-4 z-10 flex items-center gap-1.5 bg-cream/90 px-3 py-1.5 text-[10px] uppercase tracking-widest text-ink backdrop-blur-sm transition-all duration-200 hover:bg-cream hover:text-red opacity-80 group-hover:opacity-100 shadow-sm"
        >
          <Maximize2 size={13} strokeWidth={1.5} />
          <span className="hidden sm:inline">Zoom</span>
        </button>

        {canPrev && (
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 size-10 bg-cream/90 backdrop-blur-sm hover:bg-cream flex items-center justify-center text-ink hover:text-red transition-colors"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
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
            className="absolute right-4 top-1/2 -translate-y-1/2 size-10 bg-cream/90 backdrop-blur-sm hover:bg-cream flex items-center justify-center text-ink hover:text-red transition-colors"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* Thumbnails Bar */}
      {shots.length > 1 && (
        <div className="flex items-center justify-between gap-4" role="tablist" aria-label="Product images">
          <p className="text-[10px] uppercase tracking-[0.16em] text-ink/50">
            View {String(active + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}
          </p>
          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
            {shots.map((shot, i) => (
              <button
                key={shot.label}
                type="button"
                role="tab"
                id={`gallery-thumb-${i}`}
                aria-selected={active === i}
                aria-controls="gallery-main"
                aria-label={`Show image ${i + 1} of ${shots.length}`}
                onClick={() => setActive(i)}
                className={cn(
                  "shrink-0 w-11 overflow-hidden transition-opacity md:w-14",
                  active === i ? "opacity-100 ring-1 ring-ink" : "opacity-45 hover:opacity-100"
                )}
              >
                <PlaceholderImage
                  label={shot.label}
                  tone={shot.tone}
                  aspect="square"
                  rounded={false}
                  src={shot.src ?? undefined}
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="High-resolution image viewer"
          className="fixed inset-0 z-[100] flex flex-col bg-ink/95 backdrop-blur-md text-cream animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          {/* Header Controls */}
          <div
            className="flex items-center justify-between px-6 py-4 border-b border-cream/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="font-display text-lg tracking-wide">{product.name}</span>
              <span className="text-[10px] uppercase tracking-widest text-cream/50">
                [{String(active + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}]
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsZoomed((z) => !z)}
                aria-label={isZoomed ? "Zoom out" : "Zoom in"}
                className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] uppercase tracking-wider text-cream/80 hover:text-cream border border-cream/20 hover:border-cream/50 transition-colors"
              >
                {isZoomed ? (
                  <>
                    <ZoomOut size={14} /> <span>100%</span>
                  </>
                ) : (
                  <>
                    <ZoomIn size={14} /> <span>200%</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="p-2 text-cream/70 hover:text-cream transition-colors"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Main Stage */}
          <div
            className="relative flex-1 flex items-center justify-center p-4 md:p-8 overflow-hidden select-none"
            onClick={(e) => {
              // Click on backdrop outside image closes modal, click on image zooms
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            {shots[active].src ? (
              <div
                className={cn(
                  "relative max-h-[80vh] max-w-[85vw] transition-transform duration-300 ease-out",
                  isZoomed ? "scale-[1.8] cursor-zoom-out" : "scale-100 cursor-zoom-in"
                )}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsZoomed((z) => !z);
                }}
              >
                <Image
                  src={shots[active].src!}
                  alt={shots[active].label}
                  width={1200}
                  height={1500}
                  unoptimized
                  className="max-h-[80vh] w-auto object-contain rounded-none shadow-2xl"
                  priority
                />
              </div>
            ) : (
              <div className="w-full max-w-md aspect-[3/4] bg-cream/10 border border-cream/20 flex items-center justify-center">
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
                className="absolute left-6 top-1/2 -translate-y-1/2 size-12 rounded-full bg-cream/10 hover:bg-cream/20 flex items-center justify-center text-cream transition-colors backdrop-blur-sm"
              >
                <ChevronLeft size={24} strokeWidth={1.5} />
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
                className="absolute right-6 top-1/2 -translate-y-1/2 size-12 rounded-full bg-cream/10 hover:bg-cream/20 flex items-center justify-center text-cream transition-colors backdrop-blur-sm"
              >
                <ChevronRight size={24} strokeWidth={1.5} />
              </button>
            )}
          </div>

          {/* Bottom Thumbnails Strip in Lightbox */}
          {shots.length > 1 && (
            <div
              className="flex justify-center gap-2 py-4 border-t border-cream/10 px-4 bg-ink/60 overflow-x-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {shots.map((shot, i) => (
                <button
                  key={`lb-${shot.label}`}
                  type="button"
                  aria-label={`Go to image ${i + 1}`}
                  onClick={() => {
                    setActive(i);
                    setIsZoomed(false);
                  }}
                  className={cn(
                    "relative size-12 overflow-hidden border transition-all",
                    active === i
                      ? "border-cream scale-105"
                      : "border-cream/20 opacity-50 hover:opacity-100"
                  )}
                >
                  {shot.src ? (
                    <Image
                      src={shot.src}
                      alt={shot.label}
                      fill
                      unoptimized
                      className="object-cover"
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

