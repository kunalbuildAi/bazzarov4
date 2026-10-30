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
          description="Explore handcrafted fine jewellery in 18k 18K PVD gold stainless steel and heavyweight organic canvas tote bags."
          level="h1"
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

  const hasDiscount = Boolean(product.compareAtPrice && product.compareAtPrice > product.price);
  const discountPercent = hasDiscount
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0;

  return (
    <article className="group relative border border-line/70 hover:border-brand-cocoa/50 bg-surface overflow-hidden transition-colors duration-300 shadow-none hover:shadow-xs cursor-pointer flex flex-col justify-between">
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
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-[10px] uppercase tracking-widest text-ink/50">
              {product.name}
            </div>
          )}
        </div>

        {/* Wishlist Button: top-right */}
        <WishlistButton
          slug={product.slug}
          className="absolute top-3.5 right-3.5 bg-surface/85 backdrop-blur-sm shadow-none hover:bg-surface hover:text-brand-cocoa transition-all z-20"
        />

        {/* Badges: top-left */}
        <div className="absolute top-3.5 left-3.5 flex flex-col items-start gap-1.5 pointer-events-none z-20">
          {product.isNew && (
            <span className="micro-label bg-peach-light/95 backdrop-blur-sm px-2 py-0.5 text-[9px] text-ink border border-peach/50 font-semibold shadow-2xs">
              New
            </span>
          )}
          {(product.isSale || hasDiscount) && (
            <span className="micro-label bg-brand-cocoa/95 backdrop-blur-sm px-2 py-0.5 text-[9px] text-ivory border border-brand-cocoa font-semibold shadow-2xs">
              {discountPercent > 0 ? `-${discountPercent}%` : "Sale"}
            </span>
          )}
        </div>

        {/* Floating Minimal Action Controls ("VIEW DETAILS +" & Quick Add Bag) */}
        <div className="absolute bottom-3 inset-x-2.5 sm:inset-x-3 z-20 flex items-center justify-center gap-1.5 sm:gap-2 transition-all duration-300 opacity-100 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0">
          {/* VIEW DETAILS + Button with QuickView Modal */}
          <QuickView
            product={product}
            imageSrc={src}
            trigger={(openModal) => (
              <button
                type="button"
                onClick={openModal}
                className="flex-1 h-9 bg-[#FFFDF8]/95 hover:bg-[#2B211B] text-[#2B211B] hover:text-[#FFFDF8] border border-[#2B211B]/15 hover:border-[#2B211B] px-2.5 sm:px-3 flex items-center justify-between shadow-xs transition-colors duration-200 cursor-pointer"
                aria-label={`View quick details for ${product.name}`}
              >
                <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.16em] uppercase font-semibold whitespace-nowrap">
                  VIEW DETAILS
                </span>
                <span className="text-xs font-light opacity-75 shrink-0 ml-1">+</span>
              </button>
            )}
          />

          {/* Quick Add to Bag Square Button */}
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Quick add ${product.name} to bag`}
            className="size-9 bg-[#FFFDF8]/95 hover:bg-[#2B211B] text-[#2B211B] hover:text-[#FFFDF8] border border-[#2B211B]/15 hover:border-[#2B211B] flex items-center justify-center shadow-xs transition-colors duration-200 shrink-0 cursor-pointer"
          >
            {added ? (
              <Check size={14} className="text-emerald-700" />
            ) : (
              <ShoppingBag size={14} strokeWidth={1.4} />
            )}
          </button>
        </div>
      </div>

      <div className="p-3.5 sm:p-4 bg-surface border-t border-line/40 pointer-events-none">
        <p className="micro-label text-[9px] text-muted tracking-[0.2em] uppercase truncate">
          {product.categorySlug.replace(/-/g, " ")}
        </p>
        <h3 className="mt-1 font-sans text-[14px] sm:text-[15px] font-medium leading-snug tracking-normal text-ink group-hover:text-brand-cocoa transition-colors line-clamp-1">
          {product.name}
        </h3>
        <div className="mt-2 flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="font-sans text-sm sm:text-base font-semibold text-ink">
              {formatPrice(product.price, product.currency)}
            </span>
            {product.compareAtPrice && (
              <span className="font-sans text-xs text-muted/60 line-through">
                {formatPrice(product.compareAtPrice, product.currency)}
              </span>
            )}
          </div>
          {product.colors && product.colors.length > 1 && (
            <span className="text-[10px] text-muted font-sans font-light">
              {product.colors.length} shades
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
