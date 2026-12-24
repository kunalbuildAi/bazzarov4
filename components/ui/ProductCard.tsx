"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { WishlistButton } from "@/components/ui/WishlistButton";
import { getClientProductImage } from "@/lib/clientImages";
import { isStudioPhoto } from "@/lib/productPhotos";
import { useStore } from "@/lib/store";
import { isInStock } from "@/lib/inventory";
import { productCardSrcSet, PRODUCT_CARD_SIZES } from "@/lib/responsiveProductImages";

/** The badge each range has earned from its own product data. */
function badgeFor(product: Product): string | null {
  if (product.copyReviewStatus === "image-mismatch") return "Details under review";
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
  const resolvedImg = product.copyReviewStatus === "image-mismatch" ? undefined : imageSrc ?? getClientProductImage(product.slug);

  const hasDiscount = Boolean(product.compareAtPrice && product.compareAtPrice > product.price);
  const discountPercent = hasDiscount
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0;
  const badge = badgeFor(product);
  const available = product.copyReviewStatus !== "image-mismatch" && isInStock(product);
  const needsOptions = product.sizes.length > 1 || product.colors.length > 1;

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!available) return;
    if (needsOptions) { window.location.href = "/product/" + encodeURIComponent(product.slug) + "/"; return; }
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

  if (!resolvedImg || product.copyReviewStatus === "image-mismatch") return null;
  const studio = isStudioPhoto(resolvedImg);
  return (
    <article className="group relative flex h-full flex-col bg-canvas transition-colors duration-300">
      {/* Whole-card link */}
      <Link
        href={`/product/${product.slug}/`}
        aria-label={`View ${product.name}`}
        className="absolute inset-0 z-10 rounded-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      />

      <div className="relative aspect-[4/5] overflow-hidden rounded-brand bg-sand">
        <PlaceholderImage
          label={product.copyReviewStatus === "image-mismatch" ? "Product imagery being verified" : resolvedImg === product.primaryImagePath && product.primaryImageAlt ? product.primaryImageAlt : product.name}
          tone={product.imageTone}
          material={product.categorySlug}
          src={resolvedImg}
          srcSet={productCardSrcSet(resolvedImg)}
          sizes={PRODUCT_CARD_SIZES}
          rounded={false}
          fit="contain"
          className="h-full w-full bg-white"
        />

        {badge && (
          <span className="pointer-events-none absolute left-0 top-2.5 z-20 bg-canvas/90 px-2 py-1 text-micro font-medium leading-none tracking-[0.02em] text-ink">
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
          disabled={!available}
          aria-label={!available ? `${product.name} unavailable` : needsOptions ? `Choose options for ${product.name}` : `Add ${product.name} to bag`}
          className="absolute bottom-2 left-2 z-20 flex size-9 sm:size-10 items-center justify-center rounded-full bg-white/95 text-brand disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200 hover:bg-brand hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand cursor-pointer"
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
        {studio && <span className="mt-1 text-[10px] text-muted">AI-assisted studio view</span>}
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
            <span className="font-sans text-[11px] font-medium leading-none text-brand-cocoa">
              {discountPercent}% OFF
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
