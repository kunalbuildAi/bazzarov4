"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, Check, ArrowUpRight } from "lucide-react";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { WishlistButton } from "@/components/ui/WishlistButton";
import { getClientProductImage } from "@/lib/clientImages";
import { useStore } from "@/lib/store";

export function ProductCard({
  product,
  imageSrc,
}: {
  product: Product;
  /** Pre-resolved image URL, passed down from a server component. */
  imageSrc?: string;
}) {
  const [added, setAdded] = useState(false);
  const { addToCart, openCart } = useStore();
  const collectionLabel = product.categorySlug.replace(/-/g, " ");
  const resolvedImg = imageSrc ?? getClientProductImage(product.slug);

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      productSlug: product.slug,
      name: product.name,
      price: product.price,
      currency: product.currency,
      imageSrc: resolvedImg ?? undefined,
      size: product.sizes?.[0] ?? "One Size",
      color: product.colors?.[0] ?? "Standard",
    });
    setAdded(true);
    openCart();
    window.setTimeout(() => setAdded(false), 2000);
  }

  return (
    <article className="group relative flex flex-col justify-between border border-line hover:border-brand-cocoa bg-surface overflow-hidden transition-all duration-500 shadow-xs hover:shadow-md cursor-pointer">
      {/* 100% full-card clickable anchor overlay */}
      <Link
        href={`/product/${product.slug}/`}
        aria-label={`View ${product.name}`}
        className="absolute inset-0 z-10 focus-visible:outline-none"
      />

      <div className="relative overflow-hidden bg-[#F4EBDD] aspect-[3/4]">
        <div className="h-full w-full">
          <PlaceholderImage
            label={product.name}
            tone={product.imageTone}
            material={product.categorySlug}
            src={resolvedImg}
            className="rounded-none h-full w-full transition duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>

        {/* Ectogasm-style Vintage Editorial Border with Top Center Cameo Notch */}
        <div className="absolute inset-2 sm:inset-3 pointer-events-none z-10 border border-white/80 transition-colors duration-500 group-hover:border-white">
          {/* Top center half-circle notch */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-2.5 bg-white/90 rounded-b-full shadow-xs" />
          
          {/* Inner hairline border */}
          <div className="absolute inset-1 border border-white/40" />

          {/* Corner crosshairs */}
          <span className="absolute top-0.5 left-1 text-[8px] text-white/80 font-mono select-none leading-none">+</span>
          <span className="absolute top-0.5 right-1 text-[8px] text-white/80 font-mono select-none leading-none">+</span>
          <span className="absolute bottom-0.5 left-1 text-[8px] text-white/80 font-mono select-none leading-none">+</span>
          <span className="absolute bottom-0.5 right-1 text-[8px] text-white/80 font-mono select-none leading-none">+</span>
        </div>

        {/* Wishlist Button: top-right */}
        <WishlistButton
          slug={product.slug}
          className="absolute right-3.5 top-3.5 bg-surface/90 backdrop-blur-md shadow-xs hover:bg-surface hover:text-brand-cocoa transition-all z-20"
        />

        {/* Badges: top-left */}
        <div className="absolute left-3.5 top-3.5 flex flex-col items-start gap-1.5 pointer-events-none z-20">
          {product.isNew && (
            <span className="micro-label bg-surface/95 backdrop-blur-md px-2.5 py-0.5 text-[9px] text-ink border border-line/80 shadow-xs font-medium">
              New
            </span>
          )}
          {product.isSale && (
            <span className="micro-label bg-brand-caramel/95 backdrop-blur-md px-2.5 py-0.5 text-[9px] text-white border border-brand-caramel shadow-xs font-medium">
              Sale
            </span>
          )}
        </div>

        {/* Floating Action Controls (Ectogasm Style: "VIEW DETAILS +" & Quick Add Bag) */}
        <div className="absolute bottom-3 sm:bottom-4 inset-x-3 sm:inset-x-4 z-20 flex items-center justify-center gap-2 transition-all duration-300 opacity-100 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0">
          {/* VIEW DETAILS + Button */}
          <Link
            href={`/product/${product.slug}/`}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 max-w-[200px] h-9 sm:h-10 bg-[#FAF2E8] hover:bg-[#2B211B] text-[#2B211B] hover:text-[#FFF9EF] p-0.5 shadow-md transition-all duration-300 group/btn block"
            aria-label={`View details for ${product.name}`}
          >
            <div className="w-full h-full border border-[#2B211B]/20 group-hover/btn:border-[#FFF9EF]/40 px-3 sm:px-4 flex items-center justify-between transition-colors">
              <span className="font-serif text-[10px] sm:text-[11px] tracking-[0.2em] uppercase font-medium">
                VIEW DETAILS
              </span>
              <span className="text-xs sm:text-sm font-light ml-1.5">+</span>
            </div>
          </Link>

          {/* Quick Add to Bag Square Button */}
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Quick add ${product.name} to bag`}
            className="size-9 sm:size-10 bg-[#FAF2E8] hover:bg-[#2B211B] text-[#2B211B] hover:text-[#FFF9EF] p-0.5 shadow-md transition-all duration-300 group/bag shrink-0 cursor-pointer"
          >
            <div className="w-full h-full border border-[#2B211B]/20 group-hover/bag:border-[#FFF9EF]/40 flex items-center justify-center transition-colors">
              {added ? (
                <Check size={14} className="text-emerald-700 group-hover/bag:text-emerald-400" />
              ) : (
                <ShoppingBag size={14} strokeWidth={1.4} />
              )}
            </div>
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-5 bg-surface border-t border-line/60 flex flex-col justify-between flex-1 pointer-events-none">
        <div>
          <p className="micro-label text-[10px] text-muted tracking-[0.2em] uppercase truncate">
            {collectionLabel}
          </p>
          <h3 className="mt-1.5 serif-display text-lg sm:text-xl font-normal leading-snug tracking-normal text-ink group-hover:text-brand-cocoa transition-colors">
            {product.name}
          </h3>
        </div>

        <div className="mt-3 pt-3 border-t border-line/40 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-base sm:text-lg font-medium text-ink tracking-tight">
              {formatPrice(product.price, product.currency)}
            </span>
            {product.compareAtPrice && (
              <span className="font-serif text-xs text-muted/60 line-through">
                {formatPrice(product.compareAtPrice, product.currency)}
              </span>
            )}
          </div>
          <span className="text-muted/60 group-hover:text-brand-cocoa group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-xs font-mono">
            <ArrowUpRight size={15} strokeWidth={1.5} />
          </span>
        </div>
      </div>
    </article>
  );
}
