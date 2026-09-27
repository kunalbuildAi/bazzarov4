"use client";

import { useState } from "react";
import { Product } from "@/lib/types";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { readRecentViews } from "@/lib/recentlyViewed";

export function RecentlyViewed({
  products,
  currentSlug,
  imageSrcBySlug,
}: {
  products: Product[];
  currentSlug: string;
  /** Server-resolved image URLs, so this client component never imports node:fs. */
  imageSrcBySlug?: Record<string, string | null>;
}) {
  const [slugs] = useState<string[] | null>(() => {
    // Lazy-init from localStorage on the client; SSR returns null (no storage).
    return typeof window === "undefined" ? null : readRecentViews();
  });

  if (!slugs) return null;
  const items = slugs
    .filter((s) => s !== currentSlug)
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 4);

  if (items.length === 0) return null;

  return (
    <div className="mt-16 md:mt-20">
      <h2 className="font-display text-3xl mb-8">Recently viewed</h2>
      <ProductGrid products={items} imageSrcBySlug={imageSrcBySlug} />
    </div>
  );
}
