"use client";

import { useState, useEffect } from "react";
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
  const [slugs, setSlugs] = useState<string[]>([]);

  useEffect(() => {
    setSlugs(readRecentViews());
  }, []);

  if (!slugs.length) return null;

  const items = slugs
    .filter((s) => s !== currentSlug)
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 4);

  if (items.length === 0) return null;

  return (
    <div className="mt-16 md:mt-20">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-caramel text-xs">✦</span>
        <h2 className="serif-display text-2xl sm:text-3xl text-ink font-light tracking-wide">
          RECENTLY EXAMINED
        </h2>
      </div>
      <ProductGrid products={items} imageSrcBySlug={imageSrcBySlug} />
    </div>
  );
}
