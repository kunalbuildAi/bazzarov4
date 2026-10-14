"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { WishlistButton } from "@/components/ui/WishlistButton";
import { QuickView } from "@/components/ui/QuickView";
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

  const hasDiscount = Boolean(product.compareAtPrice && product.compareAtPrice > product.price);
  const discountPercent = hasDiscount
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0;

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
    <article className="group relative flex flex-col justify-between border border-line/70 hover:border-brand-cocoa/50 bg-surface overflow-hidden transition-colors duration-300 shadow-none hover:shadow-xs cursor-pointer">
      {/* 100% full-card clickable anchor overlay */}
      <Link
        href={`/product/${product.slug}/`}
        aria-label={`View ${product.name}`}
        className="absolute inset-0 z-10 focus-visible:outline-none"
      />

      <div className="relative overflow-hidden bg-[#F4EBDD] aspect-[4/5]">
        <div className="h-full w-full">
          <PlaceholderImage
            label={product.name}
            tone={product.imageTone}
            material={product.categorySlug}
            src={resolvedImg}
            className="rounded-none h-full w-full transition duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>

        {/* Wishlist Button: top-right */}
        <WishlistButton
          slug={product.slug}
          className="absolute right-3.5 top-3.5 bg-surface/85 backdrop-blur-sm shadow-none hover:bg-surface hover:text-brand-cocoa transition-all z-20"
        />

        {/* Badges: top-left */}
        <div className="absolute left-3.5 top-3.5 flex flex-col items-start gap-1.5 pointer-events-none z-20">
          {product.isNew && (
            <span className="micro-label bg-peach-light/95 backdrop-blur-sm px-2 py-0.5 text-[9px] text-ink border border-peach/50 font-semibold shadow-2xs">
              New
            </span>
          )}
          {(product.isSale || hasDiscount) && (
            <span className="micro-label bg-brand-cocoa/95 backdrop-blur-sm px-2 py-0.5 text-[9px] text-ivory border border-brand-cocoa font-semibold shadow-2xs">
              {discountPercent > 0 ? `-${discountPercent}%` : "Sale"}
            </span>
          )}
        </div>

        {/* Floating Minimal Action Controls ("VIEW DETAILS +" & Quick Add Bag) */}
        <div className="absolute bottom-3 inset-x-2.5 sm:inset-x-3 z-20 flex items-center justify-center gap-1.5 sm:gap-2 transition-all duration-300 opacity-100 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0">
          {/* VIEW DETAILS + Button with QuickView Modal */}
          <QuickView
            product={product}
            imageSrc={resolvedImg}
            trigger={(openModal) => (
              <button
                type="button"
                onClick={openModal}
                className="flex-1 h-9 bg-[#FFFDF8]/95 hover:bg-[#2B211B] text-[#2B211B] hover:text-[#FFFDF8] border border-[#2B211B]/15 hover:border-[#2B211B] px-2.5 sm:px-3 flex items-center justify-between shadow-xs transition-colors duration-200 cursor-pointer"
                aria-label={`View quick details for ${product.name}`}
              >
                <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.16em] uppercase font-semibold whitespace-nowrap">
                  VIEW DETAILS
                </span>
                <span className="text-xs font-light opacity-75 shrink-0 ml-1">+</span>
              </button>
            )}
          />

          {/* Quick Add to Bag Square Button */}
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Quick add ${product.name} to bag`}
            className="size-9 bg-[#FFFDF8]/95 hover:bg-[#2B211B] text-[#2B211B] hover:text-[#FFFDF8] border border-[#2B211B]/15 hover:border-[#2B211B] flex items-center justify-center shadow-xs transition-colors duration-200 shrink-0 cursor-pointer"
          >
            {added ? (
              <Check size={14} className="text-emerald-700" />
            ) : (
              <ShoppingBag size={14} strokeWidth={1.4} />
            )}
          </button>
        </div>
      </div>

      <div className="p-3.5 sm:p-4 bg-surface border-t border-line/40 flex flex-col justify-between flex-1 pointer-events-none">
        <div>
          <p className="micro-label text-[9px] text-muted tracking-[0.2em] uppercase truncate">
            {collectionLabel}
          </p>
          <h3 className="mt-1 font-sans text-[14px] sm:text-[15px] font-medium leading-snug tracking-normal text-ink group-hover:text-brand-cocoa transition-colors line-clamp-1">
            {product.name}
          </h3>
        </div>

        <div className="mt-2.5 flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="font-sans text-sm sm:text-base font-semibold text-ink">
              {formatPrice(product.price, product.currency)}
            </span>
            {product.compareAtPrice && (
              <span className="font-sans text-xs text-muted/60 line-through">
                {formatPrice(product.compareAtPrice, product.currency)}
              </span>
            )}
          </div>
          {product.colors && product.colors.length > 1 && (
            <span className="text-[10px] text-muted font-sans font-light">
              {product.colors.length} shades
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
