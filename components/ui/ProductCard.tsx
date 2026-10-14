"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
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
    <article className="group relative flex flex-col justify-between border border-line/70 hover:border-brand-cocoa/50 bg-surface overflow-hidden transition-colors duration-300 shadow-none hover:shadow-xs cursor-pointer">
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
            className="rounded-none h-full w-full transition duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>

        {/* Minimal Hairline Photo Inset */}
        <div className="absolute inset-2.5 sm:inset-3 pointer-events-none z-10 border border-white/35 transition-colors duration-500 group-hover:border-white/60" />

        {/* Wishlist Button: top-right */}
        <WishlistButton
          slug={product.slug}
          className="absolute right-3.5 top-3.5 bg-surface/85 backdrop-blur-sm shadow-none hover:bg-surface hover:text-brand-cocoa transition-all z-20"
        />

        {/* Badges: top-left */}
        <div className="absolute left-3.5 top-3.5 flex flex-col items-start gap-1.5 pointer-events-none z-20">
          {product.isNew && (
            <span className="micro-label bg-surface/90 backdrop-blur-sm px-2 py-0.5 text-[9px] text-ink border border-line/60 font-medium">
              New
            </span>
          )}
          {product.isSale && (
            <span className="micro-label bg-brand-caramel/90 backdrop-blur-sm px-2 py-0.5 text-[9px] text-white border border-brand-caramel font-medium">
              Sale
            </span>
          )}
        </div>

        {/* Floating Minimal Action Controls ("VIEW DETAILS +" & Quick Add Bag) */}
        <div className="absolute bottom-3 sm:bottom-3.5 inset-x-3 sm:inset-x-3.5 z-20 flex items-center justify-center gap-2 transition-all duration-300 opacity-100 sm:opacity-0 sm:translate-y-1.5 sm:group-hover:opacity-100 sm:group-hover:translate-y-0">
          {/* VIEW DETAILS + Button */}
          <Link
            href={`/product/${product.slug}/`}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 max-w-[190px] h-9 bg-[#FAF2E8] hover:bg-[#2B211B] text-[#2B211B] hover:text-[#FAF2E8] border border-[#2B211B]/20 hover:border-[#2B211B] px-3.5 flex items-center justify-between shadow-xs transition-colors duration-200"
            aria-label={`View details for ${product.name}`}
          >
            <span className="font-serif text-[10px] sm:text-[10.5px] tracking-[0.22em] uppercase font-medium">
              VIEW DETAILS
            </span>
            <span className="text-xs font-light ml-1.5 opacity-70">+</span>
          </Link>

          {/* Quick Add to Bag Square Button */}
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Quick add ${product.name} to bag`}
            className="size-9 bg-[#FAF2E8] hover:bg-[#2B211B] text-[#2B211B] hover:text-[#FAF2E8] border border-[#2B211B]/20 hover:border-[#2B211B] flex items-center justify-center shadow-xs transition-colors duration-200 shrink-0 cursor-pointer"
          >
            {added ? (
              <Check size={14} className="text-emerald-700" />
            ) : (
              <ShoppingBag size={14} strokeWidth={1.3} />
            )}
          </button>
        </div>
      </div>

      <div className="p-3.5 sm:p-4 bg-surface border-t border-line/40 flex flex-col justify-between flex-1 pointer-events-none">
        <div>
          <p className="micro-label text-[9px] text-muted tracking-[0.22em] uppercase truncate">
            {collectionLabel}
          </p>
          <h3 className="mt-1 font-serif text-[15px] sm:text-base font-normal leading-snug tracking-tight text-ink group-hover:text-brand-cocoa transition-colors line-clamp-1">
            {product.name}
          </h3>
        </div>

        <div className="mt-2.5 flex items-baseline gap-2">
          <span className="font-serif text-sm sm:text-base font-normal text-ink">
            {formatPrice(product.price, product.currency)}
          </span>
          {product.compareAtPrice && (
            <span className="font-serif text-xs text-muted/60 line-through">
              {formatPrice(product.compareAtPrice, product.currency)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
