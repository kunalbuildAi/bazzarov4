"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Filter, SlidersHorizontal } from "lucide-react";
import { Product } from "@/lib/types";
import { ProductCard } from "@/components/ui/ProductCard";

interface HomeCatalogGridProps {
  products: Product[];
}

type CatalogFilter = "all" | "jewellery" | "totes" | "bestsellers" | "under-1000";

const FILTER_TABS: { key: CatalogFilter; label: string; count?: number }[] = [
  { key: "all", label: "All Creations" },
  { key: "jewellery", label: "Waterproof Earrings" },
  { key: "totes", label: "Canvas Totes" },
  { key: "bestsellers", label: "Best Sellers" },
  { key: "under-1000", label: "Under ₹1,000" },
];

export function HomeCatalogGrid({ products }: HomeCatalogGridProps) {
  const [activeTab, setActiveTab] = useState<CatalogFilter>("all");
  const [visibleCount, setVisibleCount] = useState(12);

  const filteredProducts = useMemo(() => {
    switch (activeTab) {
      case "jewellery":
        return products.filter((p) => p.categorySlug === "jewellery");
      case "totes":
        return products.filter(
          (p) => p.categorySlug !== "jewellery" || p.slug.includes("tote")
        );
      case "bestsellers":
        return products.filter(
          (p) =>
            p.rating >= 4.9 ||
            p.slug.includes("croissant") ||
            p.slug.includes("goccia") ||
            p.slug.includes("archival") ||
            p.slug.includes("botanical")
        );
      case "under-1000":
        return products.filter((p) => p.price <= 1000);
      default:
        return products;
    }
  }, [products, activeTab]);

  const displayedProducts = useMemo(() => {
    return filteredProducts.slice(0, visibleCount);
  }, [filteredProducts, visibleCount]);

  const handleTabChange = (tab: CatalogFilter) => {
    setActiveTab(tab);
    setVisibleCount(12);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 12, filteredProducts.length));
  };

  return (
    <section
      id="featured-catalog"
      className="w-full bg-[#FAF7F2] text-[#2B211B] py-16 md:py-24 border-t border-[#DCCDBB]/60 scroll-mt-20 relative"
    >
      <div className="w-full max-w-[1720px] mx-auto px-5 sm:px-8 md:px-14 lg:px-20">
        {/* Section Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#2B211B]/15 mb-10">
          <div>
            <div className="flex items-center gap-2 text-[11px] sm:text-[12px] uppercase tracking-[0.25em] font-medium text-[#8C6D46] mb-2.5">
              <span>EXPLORE THE ATELIER</span>
              <span className="text-[#DE7C5A] text-xs">✦</span>
              <span className="text-[#2B211B]/60 font-normal">
                {products.length} Handcrafted Works
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#2B211B] leading-[1.1]">
              The Complete Store Catalog.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#5C4A3E] mt-3 leading-relaxed max-w-xl">
              From mirror-polished 316L stainless steel chunky hoops to heavy 18oz unbleached duck canvas totes.
              Engineered for longevity and tactile daily wear.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-[#5C4A3E] hidden sm:inline">
              Showing <span className="font-medium text-[#2B211B]">{displayedProducts.length}</span> of{" "}
              <span className="font-medium text-[#2B211B]">{filteredProducts.length}</span> items
            </span>
            <Link
              href="/shop/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium px-5 py-3 rounded-full bg-[#2B211B] text-[#FFF9EF] hover:bg-[#8C6D46] transition-colors shadow-xs"
            >
              <span>View Full Shop</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </header>

        {/* Tab Filters */}
        <div className="flex items-center justify-between gap-4 overflow-x-auto pb-4 mb-10 scrollbar-none border-b border-[#2B211B]/10">
          <div className="flex items-center gap-2 sm:gap-3">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleTabChange(tab.key)}
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-sans tracking-[0.1em] uppercase whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#2B211B] text-[#FFF9EF] font-medium shadow-xs"
                      : "bg-white/80 text-[#2B211B]/70 border border-[#2B211B]/15 hover:border-[#2B211B]/40 hover:text-[#2B211B]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-2 text-xs text-[#5C4A3E]">
            <Sparkles size={14} className="text-[#DE7C5A]" />
            <span>Fast Express Dispatch</span>
          </div>
        </div>

        {/* E-Commerce Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {displayedProducts.map((product) => (
            <div key={product.slug} className="w-full">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* Load More & Pagination Bar */}
        <div className="mt-14 flex flex-col items-center justify-center gap-4 text-center">
          {visibleCount < filteredProducts.length ? (
            <button
              type="button"
              onClick={handleLoadMore}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border border-[#2B211B] bg-transparent hover:bg-[#2B211B] text-[#2B211B] hover:text-[#FFF9EF] text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 shadow-xs cursor-pointer active:scale-98"
            >
              <span>Load More Creations</span>
              <span className="text-[10px] opacity-70">
                ({filteredProducts.length - visibleCount} more)
              </span>
            </button>
          ) : (
            <div className="flex flex-col items-center gap-2 text-xs text-[#5C4A3E]">
              <p>You have viewed all {filteredProducts.length} objects in this curation.</p>
              <Link
                href="/shop/"
                className="inline-flex items-center gap-1.5 uppercase tracking-[0.18em] font-medium text-[#2B211B] hover:text-[#8C6D46] underline underline-offset-4 mt-2"
              >
                <span>Browse All Collections in Store</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

