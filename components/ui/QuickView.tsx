"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, X } from "lucide-react";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { getSwatch } from "@/lib/colors";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/cn";

export function QuickView({
  product,
  imageSrc,
  className,
  trigger,
}: {
  product: Product;
  /** Server-resolved image URL. Null when no local photo exists. */
  imageSrc?: string | null;
  className?: string;
  trigger?: (open: (e: React.MouseEvent) => void) => React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState(product.colors?.[0] ?? "Standard");
  const [size, setSize] = useState(product.sizes?.[0] ?? "One Size");
  const { addToCart, openCart } = useStore();
  const ref = useRef<HTMLDivElement>(null);
  const inStock = product.stock === undefined || product.stock > 0;

  // Focus + ESC + body scroll lock (WCAG 2.4.3)
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const raf = requestAnimationFrame(() => ref.current?.focus());
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [open]);

  function handleOpen(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setOpen(true);
  }

  function handleAdd() {
    if (!inStock) return;
    addToCart({
      productSlug: product.slug,
      name: product.name,
      price: product.price,
      currency: product.currency,
      imageSrc: imageSrc ?? undefined,
      color,
      size,
    });
    setOpen(false);
    openCart();
  }

  const hasDiscount = Boolean(product.compareAtPrice && product.compareAtPrice > product.price);
  const discountPercent = hasDiscount
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0;

  return (
    <>
      {trigger ? (
        trigger(handleOpen)
      ) : (
        <button
          type="button"
          onClick={handleOpen}
          aria-label={`Quick view ${product.name}`}
          className={cn(
            "flex items-center justify-center size-8 rounded-full bg-surface/90 backdrop-blur-sm hover:bg-surface text-ink hover:text-brand-cocoa transition-colors shadow-xs cursor-pointer",
            className
          )}
        >
          <Eye size={15} strokeWidth={1.5} />
        </button>
      )}

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/60 backdrop-blur-xs transition-opacity duration-200"
          onClick={() => setOpen(false)}
          role="presentation"
        >
          <div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view ${product.name}`}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[820px] max-h-[90vh] bg-[#FAF6F0] border border-[#2B211B]/15 shadow-2xl outline-none grid md:grid-cols-2 overflow-y-auto"
          >
            {/* Left: Product Image */}
            <div className="relative aspect-[3/4] md:aspect-auto bg-[#F4EBDD] min-h-[300px]">
              {imageSrc ? (
                <Image
                  src={imageSrc}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 410px"
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-micro uppercase tracking-widest text-ink/50 p-6 text-center">
                  {product.name}
                </div>
              )}
              {hasDiscount && (
                <span className="absolute top-3 left-3 bg-brand-caramel text-white text-micro uppercase tracking-wider font-medium px-2 py-0.5 shadow-xs">
                  -{discountPercent}%
                </span>
              )}
            </div>

            {/* Right: Details & Actions */}
            <div className="p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <p className="micro-label text-micro text-muted tracking-[0.22em] uppercase">
                    {product.categorySlug.replace(/-/g, " ")}
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close quick view"
                    className="text-muted hover:text-ink transition-colors p-1 cursor-pointer -mr-1 -mt-1"
                  >
                    <X size={18} strokeWidth={1.5} />
                  </button>
                </div>

                <Link
                  href={`/product/${product.slug}/`}
                  onClick={() => setOpen(false)}
                  className="font-serif text-2xl sm:text-3xl text-ink hover:text-brand-cocoa transition-colors font-normal leading-snug block"
                >
                  {product.name}
                </Link>

                <div className="mt-2.5 flex items-baseline gap-2.5">
                  <span className="font-serif text-xl sm:text-2xl text-ink font-medium">
                    {formatPrice(product.price, product.currency)}
                  </span>
                  {product.compareAtPrice && (
                    <span className="font-sans tabular-nums text-sm text-muted/60 line-through">
                      {formatPrice(product.compareAtPrice, product.currency)}
                    </span>
                  )}
                  {hasDiscount && (
                    <span className="text-micro font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5 border border-emerald-200">
                      Save {formatPrice(product.compareAtPrice! - product.price, product.currency)}
                    </span>
                  )}
                </div>

                {product.material && (
                  <p className="mt-2 text-[11px] text-muted uppercase tracking-wider">
                    {product.material}
                  </p>
                )}

                <p className="mt-3.5 text-xs sm:text-sm text-ink/80 leading-relaxed line-clamp-3">
                  {product.description}
                </p>

                {/* Color Selector */}
                {product.colors && product.colors.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-line/60">
                    <p className="text-micro uppercase tracking-wider text-muted mb-2 font-medium">
                      Finish / Color — <span className="text-ink">{color}</span>
                    </p>
                    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Color">
                      {product.colors.map((c) => (
                        <button
                          key={c}
                          type="button"
                          role="radio"
                          aria-checked={color === c}
                          aria-label={c}
                          onClick={() => setColor(c)}
                          className={cn(
                            "px-3 py-1 text-[11px] border transition-all cursor-pointer font-sans",
                            color === c
                              ? "border-brand-cocoa bg-brand-cocoa text-[#FAF6F0]"
                              : "border-line bg-surface text-ink hover:border-brand-cocoa/50"
                          )}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size Selector */}
                {product.sizes && product.sizes.length > 1 && (
                  <div className="mt-4">
                    <p className="text-micro uppercase tracking-wider text-muted mb-2 font-medium">
                      Size — <span className="text-ink">{size}</span>
                    </p>
                    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
                      {product.sizes.map((s) => (
                        <button
                          key={s}
                          type="button"
                          role="radio"
                          aria-checked={size === s}
                          aria-label={s}
                          onClick={() => setSize(s)}
                          className={cn(
                            "px-3 py-1 text-[11px] border transition-all cursor-pointer font-sans",
                            size === s
                              ? "border-brand-cocoa bg-brand-cocoa text-[#FAF6F0]"
                              : "border-line bg-surface text-ink hover:border-brand-cocoa/50"
                          )}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="mt-6 pt-4 border-t border-line/60 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={!inStock}
                  className="w-full bg-[#2B211B] hover:bg-brand-cocoa text-[#FAF6F0] text-[11px] uppercase tracking-[0.2em] py-3.5 transition-colors disabled:opacity-30 cursor-pointer font-sans font-medium shadow-xs"
                >
                  {inStock ? "Add to Bag" : "Sold Out"}
                </button>

                <Link
                  href={`/product/${product.slug}/`}
                  onClick={() => setOpen(false)}
                  className="w-full text-center border border-[#2B211B]/25 hover:border-[#2B211B] text-ink hover:text-brand-cocoa text-micro uppercase tracking-[0.2em] py-2.5 transition-colors font-sans"
                >
                  View Full Product Details →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
