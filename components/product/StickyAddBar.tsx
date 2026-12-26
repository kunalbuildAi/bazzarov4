"use client";

import { useEffect, useState } from "react";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/lib/store";
import { isInStock } from "@/lib/inventory";

export function StickyAddBar({ product, image }: { product: Product; image?: string }) {
  const [visible, setVisible] = useState(false);
  const { addToCart, openCart } = useStore();

  useEffect(() => {
    function onScroll() {
      // Show once the user has scrolled past ~600px
      setVisible(window.scrollY > 600);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function add() {
    addToCart({
      productSlug: product.slug,
      name: product.name,
      price: product.price,
      currency: product.currency,
      imageSrc: image,
      size: product.sizes[0],
      color: product.colors[0],
    });
    openCart();
  }

  if (!visible || product.copyReviewStatus === "image-mismatch" || !isInStock(product) || product.sizes.length > 1 || product.colors.length > 1) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-surface/95 border-t border-line px-3.5 py-2.5 flex items-center justify-between gap-2.5 shadow-[0_-4px_16px_rgba(43,33,27,0.12)]">
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-ink truncate">{product.name}</p>
        <div className="flex items-baseline gap-2 mt-0.5">
          <span className="font-sans text-xs font-bold text-brand-cocoa">
            {formatPrice(product.price, product.currency)}
          </span>
          {product.compareAtPrice && (
            <span className="font-sans text-micro text-muted line-through">
              {formatPrice(product.compareAtPrice, product.currency)}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={add}
          className="border border-brand-cocoa bg-brand-cocoa text-white text-micro uppercase tracking-wider font-semibold rounded-md px-4 py-3 active:scale-95 transition-all cursor-pointer"
        >
          Add to Bag
        </button>
      </div>
    </div>
  );
}
