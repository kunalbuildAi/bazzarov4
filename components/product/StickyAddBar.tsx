"use client";

import { useEffect, useState } from "react";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/lib/store";

export function StickyAddBar({ product, image }: { product: Product; image?: string }) {
  const [visible, setVisible] = useState(false);
  const { addToCart, openCart } = useStore();

  useEffect(() => {
    function onScroll() {
      // Show once the user has scrolled past ~600px (past the Add to Cart button on most PDPs)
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

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-cream border-t border-ink/15 px-4 py-3 flex items-center gap-3 shadow-[0_-2px_8px_rgba(20,18,15,0.04)]">
      <div className="flex-1 min-w-0">
        <p className="text-sm text-ink truncate">{product.name}</p>
        <p className="text-[11px] uppercase tracking-widest-plus text-ink/60">
          {formatPrice(product.price, product.currency)}
        </p>
      </div>
      <button
        type="button"
        onClick={add}
        className="bg-ink text-cream text-[11px] uppercase tracking-widest-plus rounded-brand px-5 py-3 hover:bg-red transition-colors shrink-0"
      >
        Add to Bag
      </button>
    </div>
  );
}
