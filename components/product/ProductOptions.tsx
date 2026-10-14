"use client";

import { useState } from "react";
import { Product } from "@/lib/types";
import { getSwatch } from "@/lib/colors";
import { cn } from "@/lib/cn";
import { useStore } from "@/lib/store";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { isInStock } from "@/lib/inventory";

export function ProductOptions({
  product,
  image,
}: {
  product: Product;
  /** Resolved product image URL (server passes this down). */
  image?: string;
}) {
  const [size, setSize] = useState<string | null>(product.sizes.length > 0 ? product.sizes[0] : null);
  const [color, setColor] = useState(product.colors[0]);
  const [added, setAdded] = useState(false);
  const { addToCart, openCart, cartCount } = useStore();
  const inStock = isInStock(product);

  function addItem() {
    if (!inStock) return;
    addToCart({
      productSlug: product.slug,
      name: product.name,
      price: product.price,
      currency: product.currency,
      imageSrc: image,
      size: size ?? undefined,
      color,
    });
  }

  function handleAdd() {
    addItem();
    setAdded(true);
    openCart();
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div>
      <div className="flex items-center justify-between py-5 border-b border-ink/15">
        <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
          Color — {color}
        </span>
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
                color === c ? "ring-ink" : "ring-ink/15 hover:ring-ink/40"
              )}
              style={{ backgroundColor: getSwatch(c) }}
            />
          ))}
        </div>
      </div>

      {product.sizes.length > 1 && (
        <div className="flex items-center justify-between py-5 border-b border-ink/15">
          <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
            Size {size ? `— ${size}` : ""}
          </span>
          <div className="flex flex-wrap justify-end gap-2" role="radiogroup" aria-label="Size">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={size === s}
                onClick={() => setSize(s)}
                className={cn(
                  "min-w-[44px] text-xs font-semibold border rounded-brand px-3 py-2 transition-colors",
                  size === s
                    ? "border-brand-cocoa bg-brand-cocoa text-ivory shadow-xs"
                    : "border-line bg-surface text-ink hover:border-brand-cocoa"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="py-6">
        <MagneticButton className="block w-full">
          <button
            type="button"
            disabled={(product.sizes.length > 1 && !size) || !inStock}
            aria-disabled={(product.sizes.length > 1 && !size) || !inStock}
            onClick={handleAdd}
            className="w-full bg-[#806044] hover:bg-[#674c35] px-8 py-4 text-xs font-semibold uppercase tracking-widest text-[#FFF9EF] transition-colors shadow-md rounded-sm disabled:opacity-30 disabled:hover:bg-[#806044] cursor-pointer"
          >
            {inStock ? (added ? "Added to Bag" : "Add to Bag") : "Sold Out"}
          </button>
        </MagneticButton>
        <button
          type="button"
          onClick={openCart}
          className="mt-3 w-full border border-line bg-surface/60 px-8 py-3.5 text-xs font-medium uppercase tracking-widest text-ink transition-colors hover:border-ink hover:text-brand-cocoa rounded-sm cursor-pointer"
        >
          View bag{cartCount > 0 ? ` (${cartCount})` : ""}
        </button>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {added ? `${product.name} added to bag` : ""}
      </p>
      {product.sizes.length > 1 && !size && (
        <p className="text-[11px] text-ink/60 -mt-4 mb-2">
          Select a size before adding to bag.
        </p>
      )}
    </div>
  );
}
