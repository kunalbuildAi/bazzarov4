import { Product } from "@/lib/types";
import { ProductCard } from "@/components/ui/ProductCard";

export function ProductGrid({
  products,
  imageSrcBySlug,
}: {
  products: Product[];
  /** Pre-resolved image URLs (server passes these down so client grids never import node:fs). */
  imageSrcBySlug?: Record<string, string | null>;
}) {
  if (products.length === 0) {
    return (
      <p className="py-16 text-center text-sm text-ink/60" role="status" aria-live="polite">
        No products found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-12">
      {products.map((product) => (
        <ProductCard
          key={product.slug}
          product={product}
          imageSrc={imageSrcBySlug?.[product.slug] ?? undefined}
        />
      ))}
    </div>
  );
}
