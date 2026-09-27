import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Badge } from "@/components/ui/Badge";
import { WishlistButton } from "@/components/ui/WishlistButton";

export function ProductCard({
  product,
  imageSrc,
}: {
  product: Product;
  /** Pre-resolved image URL, passed down from a server component. */
  imageSrc?: string;
}) {
  const collectionLabel = `${product.categorySlug.replace(/-/g, " ")} · ${product.subCategorySlug.replace(/-/g, " ")}`;

  return (
    <article className="group">
      <div className="relative overflow-hidden bg-ink">
        <Link
          href={`/product/${product.slug}/`}
          aria-label={`View ${product.name}`}
          className="block focus-visible:outline-none"
        >
          <div style={{ viewTransitionName: `product-${product.slug}` }}>
            <PlaceholderImage
              label={product.name}
              tone={product.imageTone}
              material={product.categorySlug}
              src={imageSrc ?? `/images/products/${product.slug}.jpg`}
              className="rounded-none transition duration-700 ease-out group-hover:scale-[1.025]"
            />
          </div>
        </Link>

        <WishlistButton slug={product.slug} className="absolute left-3 top-3 bg-cream/90 shadow-none backdrop-blur-sm hover:bg-cream" />
        {(product.isNew || product.isSale) && (
          <div className="absolute right-3 top-3 flex flex-col items-end gap-1.5">
            {product.isNew && <Badge>New</Badge>}
            {product.isSale && <Badge variant="red">Sale</Badge>}
          </div>
        )}
      </div>

      <div className="grid grid-cols-[1fr_auto] gap-x-3 border-b border-ink/15 py-4">
        <div className="min-w-0">
          <p className="truncate text-[10px] uppercase tracking-[0.14em] text-ink/50">{collectionLabel}</p>
          <h3 className="mt-1.5 font-display text-xl leading-none tracking-[-0.035em] text-ink">
            <Link href={`/product/${product.slug}/`} className="transition-colors hover:text-red focus-visible:outline-none">
              {product.name}
            </Link>
          </h3>
        </div>
        <div className="flex items-start gap-2 pt-0.5 text-right">
          <div>
            <p className={product.isSale ? "text-sm text-red" : "text-sm text-ink"}>{formatPrice(product.price, product.currency)}</p>
            {product.compareAtPrice && <p className="mt-1 text-[11px] text-ink/45 line-through">{formatPrice(product.compareAtPrice, product.currency)}</p>}
          </div>
          <ArrowUpRight size={15} strokeWidth={1.3} className="mt-0.5 text-ink/45 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
        </div>
      </div>
    </article>
  );
}
