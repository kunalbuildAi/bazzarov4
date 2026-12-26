"use client";

import { useState } from "react";
import { ShoppingBag, ShieldCheck, Minus, Plus } from "lucide-react";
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
  const [quantity, setQuantity] = useState(1);
  const { addToCart, openCart, cart } = useStore();
  const inStock = product.copyReviewStatus !== "image-mismatch" && isInStock(product);

  const alreadyInBag = cart.filter(item=>item.productSlug===product.slug).reduce((total,item)=>total+item.qty,0);
  const maxQuantity = Math.max(0, Math.min(10, Math.floor(product.stock ?? 0) - alreadyInBag));
  const selectedQuantity = Math.min(quantity, Math.max(1,maxQuantity));
  function addItem() {
    if (!inStock || !maxQuantity) return;
    for(let i=0;i<selectedQuantity;i++) addToCart({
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
    if (!inStock || maxQuantity===0) return;
    addItem();
    setAdded(true);
    setQuantity(1);
    openCart();
    window.setTimeout(() => setAdded(false), 1800);
  }

  if (product.copyReviewStatus === "image-mismatch") return <p className="py-6 text-sm text-muted">Product imagery and options are being verified. This item is temporarily unavailable to add to bag.</p>;

  return (
    <div>
      <div className="flex items-center justify-between py-5 border-b border-line/60">
        <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
          Color: <span className="text-ink font-medium">{color}</span>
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
                "size-6 rounded-full ring-1 ring-offset-2 ring-offset-canvas transition-all",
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
            Size {size ? `: ${size}` : ""}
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
                    ? "border-brand-cocoa bg-brand-cocoa text-ivory "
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
      <div className="py-4 space-y-3">
        <div className="flex items-center justify-between gap-3"><span className="text-sm font-semibold">Quantity</span><div className="flex items-center border border-line bg-white rounded-md"><button type="button" aria-label="Decrease quantity" onClick={()=>setQuantity(n=>Math.max(1,n-1))} disabled={selectedQuantity<=1} className="p-2.5 disabled:opacity-30"><Minus size={16}/></button><span className="w-9 text-center text-sm font-bold tabular-nums" aria-live="polite">{selectedQuantity}</span><button type="button" aria-label="Increase quantity" onClick={()=>setQuantity(n=>Math.min(maxQuantity,n+1))} disabled={selectedQuantity>=maxQuantity} className="p-2.5 disabled:opacity-30"><Plus size={16}/></button></div></div>
        {/* Standard Add to Bag Button */}
        <MagneticButton className="block w-full">
          <button
            type="button"
            disabled={(product.sizes.length > 1 && !size) || !inStock || maxQuantity===0}
            aria-disabled={(product.sizes.length > 1 && !size) || !inStock || maxQuantity===0}
            onClick={handleAdd}
            className="w-full border-2 border-brand-cocoa bg-brand-cocoa hover:bg-ink hover:border-ink px-8 py-4 text-sm font-bold uppercase tracking-[0.06em] text-white transition-colors rounded-md flex items-center justify-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <ShoppingBag className="size-4" />
            <span>{inStock ? (added ? "Added to Bag" : maxQuantity===0 ? "Quantity in bag" : "Add to Bag") : "Unavailable"}</span>
          </button>
        </MagneticButton>

        {/* Micro-incentive note */}
        <div className="flex items-center justify-center gap-1.5 pt-1 text-[11px] text-muted">
          <ShieldCheck className="size-3.5 text-brand-cocoa" />
          <span>Checkout temporarily unavailable. Save items in your bag.</span>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {added ? `${product.name} added to bag` : ""}
      </p>
      {product.sizes.length > 1 && !size && (
        <p className="text-[11px] text-error -mt-2 mb-2">
          Please select a size before proceeding.
        </p>
      )}
    </div>
  );
}
