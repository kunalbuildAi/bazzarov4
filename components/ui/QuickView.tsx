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
}: {
  product: Product;
  /** Server-resolved image URL. Null when no local photo exists. */
  imageSrc?: string | null;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState(product.colors[0]);
  const { addToCart } = useStore();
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

  function handleAdd() {
    if (!inStock) return;
    addToCart({
      productSlug: product.slug,
      name: product.name,
      price: product.price,
      currency: product.currency,
      imageSrc: imageSrc ?? undefined,
      color,
      size: product.sizes[0],
    });
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
        }}
        aria-label={`Quick view ${product.name}`}
        className={cn(
          "flex items-center justify-center size-8 rounded-full bg-cream/90 backdrop-blur-sm hover:bg-cream text-ink hover:text-red transition-colors",
          className
        )}
      >
        <Eye size={15} strokeWidth={1.5} />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-ink/50 backdrop-blur-sm"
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
            className="w-full max-w-[860px] bg-cream rounded-brand border border-ink/15 outline-none grid md:grid-cols-2 overflow-hidden"
          >
            <div className="relative aspect-square md:aspect-auto bg-cream-dark">
              {imageSrc ? (
                <Image
                  src={imageSrc}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 430px"
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-[10px] uppercase tracking-widest text-ink/50 p-6 text-center">
                  {product.name}
                </div>
              )}
            </div>

            <div className="p-6 md:p-8 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <Link
                    href={`/product/${product.slug}/`}
                    onClick={() => setOpen(false)}
                    className="font-display text-2xl hover:text-red transition-colors"
                  >
                    {product.name}
                  </Link>
                  <p
                    className={cn(
                      "mt-1 text-lg",
                      product.isSale ? "text-red" : "text-ink"
                    )}
                  >
                    {formatPrice(product.price, product.currency)}
                  </p>

                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close quick view"
                  className="hover:text-red transition-colors shrink-0"
                >
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>

              <p className="text-sm text-ink/70 leading-relaxed line-clamp-3 mb-5">
                {product.description}
              </p>

              {product.colors.length > 1 && (
                <div className="mb-5">
                  <p className="text-[11px] uppercase tracking-widest-plus text-ink/60 mb-2">
                    Color — {color}
                  </p>
                  <div className="flex gap-2" role="radiogroup" aria-label="Color">
                    {product.colors.map((c) => (
                      <button
                        key={c}
                        type="button"
                        role="radio"
                        aria-checked={color === c}
                        aria-label={c}
                        onClick={() => setColor(c)}
                        className={cn(
                          "size-6 rounded-full ring-1 ring-offset-2 ring-offset-cream transition-all",
                          color === c
                            ? "ring-ink"
                            : "ring-ink/15 hover:ring-ink/40"
                        )}
                        style={{ backgroundColor: getSwatch(c) }}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-auto flex gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={!inStock}
                  className="flex-1 bg-ink text-cream text-[11px] uppercase tracking-widest-plus rounded-brand px-6 py-3.5 hover:bg-red transition-colors disabled:opacity-30"
                >
                  {inStock ? "Add to Bag" : "Sold Out"}
                </button>
                <Link
                  href={`/product/${product.slug}/`}
                  onClick={() => setOpen(false)}
                  className="border border-ink/25 text-[11px] uppercase tracking-widest-plus rounded-brand px-6 py-3.5 hover:border-ink hover:text-red transition-colors"
                >
                  View full
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
