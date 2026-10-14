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
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#FFFDF8]/95 backdrop-blur-md border-t border-line px-4 py-3 flex items-center gap-3 shadow-[0_-4px_16px_rgba(43,33,27,0.08)]">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-ink truncate">{product.name}</p>
        <p className="font-sans text-sm font-bold text-brand-cocoa mt-0.5">
          {formatPrice(product.price, product.currency)}
        </p>
      </div>
      <button
        type="button"
        onClick={add}
        className="bg-[#806044] hover:bg-[#2B211B] text-[#FFF9EF] text-xs uppercase tracking-widest font-semibold rounded-sm px-6 py-3 active:scale-95 transition-all shadow-sm shrink-0 cursor-pointer"
      >
        Add to Bag
      </button>
    </div>
  );
}
