import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { WishlistButton } from "@/components/ui/WishlistButton";
import { getClientProductImage } from "@/lib/clientImages";

export function ProductCard({
  product,
  imageSrc,
}: {
  product: Product;
  /** Pre-resolved image URL, passed down from a server component. */
  imageSrc?: string;
}) {
  const collectionLabel = product.categorySlug.replace(/-/g, " ");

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
            src={imageSrc ?? getClientProductImage(product.slug)}
            className="rounded-none h-full w-full transition duration-700 ease-out group-hover:scale-[1.035]"
          />
        </div>

        {/* Wishlist Button: z-20 sits above the full-card link */}
        <WishlistButton
          slug={product.slug}
          className="absolute right-3 top-3 bg-surface/90 backdrop-blur-md shadow-xs hover:bg-surface hover:text-brand-cocoa transition-all z-20"
        />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5 pointer-events-none z-10">
          {product.isNew && (
            <span className="micro-label bg-surface/95 backdrop-blur-md px-2.5 py-1 text-[9px] text-ink border border-line/80 shadow-xs">
              New Edition
            </span>
          )}
          {product.isSale && (
            <span className="micro-label bg-brand-caramel/95 backdrop-blur-md px-2.5 py-1 text-[9px] text-ivory border border-brand-caramel shadow-xs">
              Atelier Special
            </span>
          )}
        </div>

        {/* Bottom Editorial Note */}
        <div className="absolute bottom-3 left-3 pointer-events-none z-10">
          <span className="micro-label bg-[#2B211B]/80 backdrop-blur-md px-2.5 py-1 text-[9px] text-ivory/90 border border-white/10">
            Handcrafted
          </span>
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
