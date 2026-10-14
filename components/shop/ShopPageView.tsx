"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { MasonryGrid } from "@/components/shop/MasonryGrid";
import { FilterSidebar } from "@/components/shop/FilterSidebar";
import { ProductFilterSheet } from "@/components/shop/ProductFilterSheet";
import { QuickView } from "@/components/ui/QuickView";
import { WishlistButton } from "@/components/ui/WishlistButton";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { productImage } from "@/lib/images";
import { formatPrice } from "@/lib/format";
import { Product, Category } from "@/lib/types";
import { ShoppingBag, Check } from "lucide-react";
import { useStore } from "@/lib/store";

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
}: {
  categories: Category[];
  products: Product[];
}) {
  const [searchParams, setSearchParams] = useState<URLSearchParams>(() => {
    if (typeof window !== "undefined") {
      return new URLSearchParams(window.location.search);
    }
    return new URLSearchParams();
  });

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
    if (categoryParam) list = list.filter((p) => p.categorySlug === categoryParam);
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

  const active = {
    category: categoryParam,
    size: sizeParam,
    color: colorParam,
    brand: brandParam,
    sale: saleParam,
    fresh: newParam,
    sort: sortParam,
  };

  const aspects = ["aspect-[3/4]", "aspect-square", "aspect-[4/5]", "aspect-[4/3]"];
  function pickAspect(slug: string) {
    let h = 0;
    for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) | 0;
    return aspects[Math.abs(h) % aspects.length];
  }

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
          description="Explore handcrafted fine jewellery in 18k gold vermeil and heavyweight organic canvas tote bags."
          className="mt-6 mb-10"
        />

        <div className="grid lg:grid-cols-[240px_1fr] gap-8 lg:gap-12">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <FilterSidebar categories={categories} active={active} />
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
                        ? "border-espresso bg-espresso text-ivory shadow-xs"
                        : "border-line bg-surface text-ink/70 hover:border-cocoa hover:text-ink"
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {/* Mobile Filter Sheet Drawer */}
              <ProductFilterSheet
                categories={categories}
                active={active}
                totalCount={filtered.length}
                basePath="/shop/"
              />
            </div>

            <Reveal>
              {filtered.length === 0 ? (
                <div className="py-20 text-center border border-line bg-surface p-8" role="status" aria-live="polite">
                  <span className="text-brand-caramel text-2xl block mb-2">✦</span>
                  <p className="font-serif text-xl text-ink">No products match these filters.</p>
                  <p className="text-sm text-muted mt-2">Adjust your selections or clear filters to view all products.</p>
                  <a href="/shop/" className="inline-block mt-4 micro-label text-brand-cocoa underline">
                    Clear all filters
                  </a>
                </div>
              ) : (
                <MasonryGrid>
                  {filtered.map((p) => (
                    <div key={p.slug}>
                      <ProductCardItem product={p} aspectClass={pickAspect(p.slug)} />
                    </div>
                  ))}
                </MasonryGrid>
              )}
            </Reveal>
          </div>
        </div>
      </Container>
    </div>
  );
}

function ProductCardItem({
  product,
  aspectClass,
}: {
  product: Product;
  aspectClass: string;
}) {
  const [added, setAdded] = useState(false);
  const { addToCart, openCart } = useStore();
  const src = productImage(product.slug);

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      productSlug: product.slug,
      name: product.name,
      price: product.price,
      currency: product.currency,
      imageSrc: src ?? undefined,
      size: product.sizes?.[0] ?? "One Size",
      color: product.colors?.[0] ?? "Standard",
    });
    setAdded(true);
    openCart();
    window.setTimeout(() => setAdded(false), 2000);
  }

  return (
    <article className="group relative border border-line hover:border-brand-cocoa bg-surface overflow-hidden transition-all duration-500 shadow-xs hover:shadow-md cursor-pointer flex flex-col justify-between">
      {/* 100% full-card clickable anchor overlay */}
      <a
        href={`/product/${product.slug}/`}
        aria-label={`View ${product.name}`}
        className="absolute inset-0 z-10 focus-visible:outline-none"
      />

      <div className={`relative ${aspectClass} overflow-hidden bg-[#F4EBDD]`}>
        <div className="block w-full h-full">
          {src ? (
            <img
              src={src}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-[10px] uppercase tracking-widest text-ink/50">
              {product.name}
            </div>
          )}
        </div>

        {/* Ectogasm-style Vintage Editorial Border with Top Center Cameo Notch */}
        <div className="absolute inset-2 sm:inset-3 pointer-events-none z-10 border border-white/80 transition-colors duration-500 group-hover:border-white">
          {/* Top center half-circle notch */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-2.5 bg-white/90 rounded-b-full shadow-xs" />
          
          {/* Inner hairline border */}
          <div className="absolute inset-1 border border-white/40" />

          {/* Corner crosshairs */}
          <span className="absolute top-0.5 left-1 text-[8px] text-white/80 font-mono select-none leading-none">+</span>
          <span className="absolute top-0.5 right-1 text-[8px] text-white/80 font-mono select-none leading-none">+</span>
          <span className="absolute bottom-0.5 left-1 text-[8px] text-white/80 font-mono select-none leading-none">+</span>
          <span className="absolute bottom-0.5 right-1 text-[8px] text-white/80 font-mono select-none leading-none">+</span>
        </div>

        {/* Wishlist Button: top-right */}
        <WishlistButton
          slug={product.slug}
          className="absolute top-3.5 right-3.5 bg-surface/90 backdrop-blur-md shadow-xs hover:bg-surface hover:text-brand-cocoa transition-all z-20"
        />

        {/* Badges: top-left */}
        <div className="absolute top-3.5 left-3.5 pointer-events-none z-20">
          {product.isNew && (
            <span className="micro-label bg-surface/95 px-2.5 py-0.5 text-[9px] text-ink border border-line shadow-xs font-medium">
              New
            </span>
          )}
        </div>

        {/* Floating Action Controls (Ectogasm Style: "VIEW DETAILS +" & Quick Add Bag) */}
        <div className="absolute bottom-3 sm:bottom-4 inset-x-3 sm:inset-x-4 z-20 flex items-center justify-center gap-2 transition-all duration-300 opacity-100 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0">
          {/* VIEW DETAILS + Button */}
          <a
            href={`/product/${product.slug}/`}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 max-w-[200px] h-9 sm:h-10 bg-[#FAF2E8] hover:bg-[#2B211B] text-[#2B211B] hover:text-[#FFF9EF] p-0.5 shadow-md transition-all duration-300 group/btn block"
            aria-label={`View details for ${product.name}`}
          >
            <div className="w-full h-full border border-[#2B211B]/20 group-hover/btn:border-[#FFF9EF]/40 px-3 sm:px-4 flex items-center justify-between transition-colors">
              <span className="font-serif text-[10px] sm:text-[11px] tracking-[0.2em] uppercase font-medium">
                VIEW DETAILS
              </span>
              <span className="text-xs sm:text-sm font-light ml-1.5">+</span>
            </div>
          </a>

          {/* Quick Add to Bag Square Button */}
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Quick add ${product.name} to bag`}
            className="size-9 sm:size-10 bg-[#FAF2E8] hover:bg-[#2B211B] text-[#2B211B] hover:text-[#FFF9EF] p-0.5 shadow-md transition-all duration-300 group/bag shrink-0 cursor-pointer"
          >
            <div className="w-full h-full border border-[#2B211B]/20 group-hover/bag:border-[#FFF9EF]/40 flex items-center justify-center transition-colors">
              {added ? (
                <Check size={14} className="text-emerald-700 group-hover/bag:text-emerald-400" />
              ) : (
                <ShoppingBag size={14} strokeWidth={1.4} />
              )}
            </div>
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-5 bg-surface border-t border-line/60 pointer-events-none">
        <p className="micro-label text-[9px] text-muted tracking-[0.2em] uppercase truncate">
          {product.categorySlug.replace(/-/g, " ")}
        </p>
        <h3 className="serif-display text-base sm:text-lg font-normal text-ink group-hover:text-brand-cocoa transition-colors mt-1 truncate">
          {product.name}
        </h3>
        <p className="mt-2 font-serif text-sm font-medium text-ink">
          {formatPrice(product.price, product.currency)}
        </p>
      </div>
    </article>
  );
}
