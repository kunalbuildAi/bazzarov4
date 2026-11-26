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

/** The badge each range has earned from its own product data. */
function badgeFor(product: Product): string | null {
  if (product.categorySlug === "jewellery") return "Waterproof";
  return null;
}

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
  const resolvedImg = imageSrc ?? getClientProductImage(product.slug);

  const hasDiscount = Boolean(product.compareAtPrice && product.compareAtPrice > product.price);
  const discountPercent = hasDiscount
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0;
  const badge = badgeFor(product);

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
    <article className="group relative flex h-full flex-col rounded-brand border border-line/80 bg-surface p-1.5 sm:p-2 transition-colors duration-300 hover:border-brand/40">
      {/* Whole-card link */}
      <Link
        href={`/product/${product.slug}/`}
        aria-label={`View ${product.name}`}
        className="absolute inset-0 z-10 rounded-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      />

      <div className="relative aspect-[4/5] overflow-hidden rounded-brand bg-sand">
        <PlaceholderImage
          label={product.name}
          tone={product.imageTone}
          material={product.categorySlug}
          src={resolvedImg}
          rounded={false}
          className="h-full w-full transition duration-700 ease-out group-hover:scale-[1.04]"
        />

        {badge && (
          <span className="pointer-events-none absolute left-0 top-2.5 z-20 bg-brand px-2 py-1 text-micro font-bold uppercase leading-none tracking-[0.06em] text-white">
            {badge}
          </span>
        )}

        <WishlistButton
          slug={product.slug}
          className="absolute right-2 top-2 z-20 size-8 bg-white/95 text-brand hover:bg-white"
        />

        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Add ${product.name} to bag`}
          className="absolute bottom-2 right-2 z-20 flex size-9 sm:size-10 items-center justify-center rounded-full bg-white/95 text-brand transition-colors duration-200 hover:bg-brand hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand cursor-pointer"
        >
          {added ? (
            <Check size={16} strokeWidth={2.2} />
          ) : (
            <ShoppingBag size={16} strokeWidth={2} />
          )}
        </button>
      </div>

      <div className="pointer-events-none flex flex-1 flex-col px-1 pb-1 pt-2.5 sm:px-1.5">
        <p className="line-clamp-2 min-h-[2.6em] font-sans text-[13px] leading-snug text-ink sm:text-sm">
          {product.name}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-sans text-sm font-bold text-ink sm:text-[15px]">
            {formatPrice(product.price, product.currency)}
          </span>
          {hasDiscount && (
            <span className="font-sans text-xs text-muted line-through">
              <span className="sr-only">MRP </span>
              {formatPrice(product.compareAtPrice!, product.currency)}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="rounded bg-brand-tint px-1.5 py-0.5 font-sans text-[11px] font-bold leading-none text-brand">
              {discountPercent}% OFF
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
