"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FilterSidebar } from "@/components/shop/FilterSidebar";
import { ProductFilterSheet } from "@/components/shop/ProductFilterSheet";
import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/ui/ProductCard";
import { cn } from "@/lib/cn";
import { Product, Category } from "@/lib/types";
import { matchesCatalogueCategory } from "@/lib/catalogueCategory";

type Sort = "featured" | "price-asc" | "price-desc" | "newest";

const SORTS: { key: Sort; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "newest", label: "Newest" },
  { key: "price-asc", label: "Price ↑" },
  { key: "price-desc", label: "Price ↓" },
];

function sortProducts(list: Product[], sort: Sort) {
  switch (sort) {
    case "price-asc":
      return [...list].sort((a, b) => a.price - b.price);
    case "price-desc":
      return [...list].sort((a, b) => b.price - a.price);
    case "newest":
      return [...list].sort(
        (a, b) => Number(b.isNew ?? false) - Number(a.isNew ?? false)
      );
    default:
      return list;
  }
}

export function ShopPageView({
  categories,
  products,
  imageSrcBySlug,
}: {
  categories: Category[];
  products: Product[];
  imageSrcBySlug: Record<string, string | null>;
}) {
  // Match the pre-rendered HTML first; load browser query after hydration.
  const [searchParams, setSearchParams] = useState(() => new URLSearchParams());

  useEffect(() => {
    if (typeof window !== "undefined") {
      setSearchParams(new URLSearchParams(window.location.search));
      const onPop = () => setSearchParams(new URLSearchParams(window.location.search));
      window.addEventListener("popstate", onPop);
      return () => window.removeEventListener("popstate", onPop);
    }
  }, []);

  const categoryParam = searchParams.get("category") || undefined;
  const sizeParam = searchParams.get("size") || undefined;
  const colorParam = searchParams.get("color") || undefined;
  const brandParam = searchParams.get("brand") || undefined;
  const saleParam = searchParams.get("sale") === "1";
  const newParam = searchParams.get("new") === "1";
  const sortParam = (searchParams.get("sort") as Sort) || "featured";

  const activeSort: Sort = (["featured", "price-asc", "price-desc", "newest"] as const).includes(sortParam)
    ? sortParam
    : "featured";

  const filtered = useMemo(() => {
    let list = products;
    if (categoryParam) list = list.filter((p) => matchesCatalogueCategory(p, categoryParam));
    if (sizeParam) {
      const sizeMap: Record<string, string> = {
        mini: "mini",
        everyday: "everyday",
        "work-laptop": "work-laptop",
        weekender: "weekender",
      };
      const slug = sizeMap[sizeParam] ?? sizeParam;
      list = list.filter((p) => p.subCategorySlug === slug);
    }
    if (colorParam) list = list.filter((p) => p.colors.includes(colorParam));
    if (brandParam) list = list.filter((p) => p.brandSlug === brandParam);
    if (saleParam) list = list.filter((p) => p.isSale);
    if (newParam) list = list.filter((p) => p.isNew);
    return sortProducts(list, activeSort);
  }, [products, categoryParam, sizeParam, colorParam, brandParam, saleParam, newParam, activeSort]);

  // Do not advertise globally empty facets; counts otherwise use the same predicate.
  const availableCategories = categories.filter(c => products.some(p => matchesCatalogueCategory(p, c.slug)));

  const active = {
    category: categoryParam,
    size: sizeParam,
    color: colorParam,
    brand: brandParam,
    sale: saleParam,
    fresh: newParam,
    sort: sortParam,
  };

  function handleSortClick(key: Sort) {
    const sp = new URLSearchParams(window.location.search);
    if (key === "featured") {
      sp.delete("sort");
    } else {
      sp.set("sort", key);
    }
    const newQs = sp.toString();
    const newUrl = newQs ? `/shop/?${newQs}` : "/shop/";
    window.history.pushState({}, "", newUrl);
    setSearchParams(sp);
  }

  return (
    <div className="w-full bg-canvas text-ink py-10 md:py-16">
      <Container>
        <Breadcrumbs items={[{ label: "Shop" }]} />
        <SectionHeading
          eyebrow={`${filtered.length} Products`}
          title="ALL PRODUCTS"
          description="Explore gold-tone earrings and printed canvas tote bags in everyday and statement styles. Check each item for listed specifications."
          level="h1"
          className="mt-6 mb-10"
        />

        <div className="grid lg:grid-cols-[240px_1fr] gap-8 lg:gap-12">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <FilterSidebar categories={availableCategories} active={active} />
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-line/60">
              <div className="flex flex-wrap items-center gap-2">
                <span className="micro-label text-muted mr-1 hidden sm:inline">
                  Sort:
                </span>
                {SORTS.map((s) => (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => handleSortClick(s.key)}
                    aria-current={activeSort === s.key ? "true" : undefined}
                    className={cn(
                      "micro-label px-3 py-1.5 transition-all duration-200 border text-[11px] cursor-pointer",
                      activeSort === s.key
                        ? "border-espresso bg-espresso text-ivory "
                        : "border-line bg-surface text-ink/70 hover:border-cocoa hover:text-ink"
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {/* Mobile Filter Sheet Drawer */}
              <ProductFilterSheet
                categories={availableCategories}
                active={active}
                totalCount={filtered.length}
                basePath="/shop/"
              />
            </div>

            <Reveal>
              {filtered.length === 0 ? (
                <div className="py-20 text-center border border-line bg-surface p-8" role="status" aria-live="polite">
                  
                  <p className="font-serif text-xl text-ink">No products match these filters.</p>
                  <p className="text-sm text-muted mt-2">Adjust your selections or clear filters to view all products.</p>
                  <a href="/shop/" className="inline-block mt-4 micro-label text-brand-cocoa underline">
                    Clear all filters
                  </a>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
                  {filtered.map((p) => (
                    <ProductCard key={p.slug} product={p} imageSrc={imageSrcBySlug[p.slug] ?? undefined} />
                  ))}
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </Container>
    </div>
  );
}
