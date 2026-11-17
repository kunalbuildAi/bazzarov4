"use client";

import { useState } from "react";
import { Zap, ShoppingBag, ShieldCheck } from "lucide-react";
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

  function handleInstantBuy() {
    if (!inStock) return;
    addItem();
    // Direct 1-click checkout flow (Salty / GoKwik pattern)
    window.location.href = "/checkout/";
  }

  return (
    <div>
      <div className="flex items-center justify-between py-5 border-b border-line/60">
        <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
          Color — <span className="text-ink font-medium">{color}</span>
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
                color === c ? "ring-brand-cocoa scale-110" : "ring-ink/15 hover:ring-ink/40"
              )}
              style={{ backgroundColor: getSwatch(c) }}
            />
          ))}
        </div>
      </div>

      {product.sizes.length > 1 && (
        <div className="flex items-center justify-between py-5 border-b border-line/60">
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

      {/* Dual CTA Conversion System */}
      <div className="py-6 space-y-3">
        {/* Instant 1-Click UPI Buy Button (Salty GoKwik Pattern) */}
        <button
          type="button"
          disabled={(product.sizes.length > 1 && !size) || !inStock}
          onClick={handleInstantBuy}
          className="group w-full relative overflow-hidden bg-brand-cocoa hover:bg-ink text-ivory px-6 py-4 text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-md rounded-xs flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
        >
          <Zap className="size-4 text-peach-light fill-peach-light animate-pulse" />
          <span>Buy with UPI / Card · Extra 5% Off</span>
          <span className="text-micro bg-white/20 px-2 py-0.5 rounded-full font-sans tabular-nums normal-case tracking-normal">
            ₹{Math.round(product.price * 0.95)}
          </span>
        </button>

        {/* Standard Add to Bag Button */}
        <MagneticButton className="block w-full">
          <button
            type="button"
            disabled={(product.sizes.length > 1 && !size) || !inStock}
            aria-disabled={(product.sizes.length > 1 && !size) || !inStock}
            onClick={handleAdd}
            className="w-full border border-line bg-surface hover:bg-surface/80 hover:border-brand-cocoa px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-ink transition-colors shadow-2xs rounded-xs flex items-center justify-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <ShoppingBag className="size-3.5 text-muted" />
            <span>{inStock ? (added ? "Added to Bag" : "Add to Bag") : "Sold Out"}</span>
          </button>
        </MagneticButton>

        {/* Micro-incentive note */}
        <div className="flex items-center justify-center gap-1.5 pt-1 text-[11px] text-muted">
          <ShieldCheck className="size-3.5 text-brand-cocoa" />
          <span>Guaranteed Safe Checkout · UPI, Credit/Debit, Netbanking & COD</span>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {added ? `${product.name} added to bag` : ""}
      </p>
      {product.sizes.length > 1 && !size && (
        <p className="text-[11px] text-red-600 -mt-2 mb-2">
          Please select a size before proceeding.
        </p>
      )}
    </div>
  );
}
