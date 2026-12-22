"use client";

import { useEffect, useState } from "react";
import { Zap } from "lucide-react";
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

  function buyNow() {
    addToCart({
      productSlug: product.slug,
      name: product.name,
      price: product.price,
      currency: product.currency,
      imageSrc: image,
      size: product.sizes[0],
      color: product.colors[0],
    });
    window.location.href = "/checkout/";
  }

  if (!visible || !isInStock(product) || product.sizes.length > 1 || product.colors.length > 1) return null;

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
          className="border border-line bg-surface text-ink text-micro uppercase tracking-wider font-semibold rounded-brand px-3 py-2.5 active:scale-95 transition-all cursor-pointer"
        >
          Add
        </button>
        <button
          type="button"
          onClick={buyNow}
          className="bg-brand-cocoa hover:bg-ink text-ivory text-micro uppercase tracking-wider font-semibold rounded-brand px-3.5 py-2.5 active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
        >
          <Zap className="size-3 text-champagne fill-champagne" />
          <span>Buy Now</span>
        </button>
      </div>
    </div>
  );
}
