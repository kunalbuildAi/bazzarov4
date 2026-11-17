"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Sparkles, ShoppingBag } from "lucide-react";
import { Product } from "@/lib/types";
import { ProductCard } from "@/components/ui/ProductCard";

interface ToteBagsShowcaseProps {
  products: Product[];
}

type ToteFilter = "all" | "botanical-floral" | "anime-manga" | "graphic-prints" | "archival";

const FILTER_PILLS: { key: ToteFilter; label: string }[] = [
  { key: "all", label: "All Totes (17)" },
  { key: "botanical-floral", label: "Botanical & Floral" },
  { key: "anime-manga", label: "Architectural & Studio" },
  { key: "graphic-prints", label: "Graphic & Illustrated" },
  { key: "archival", label: "Archival 18oz" },
];

export function ToteBagsShowcase({ products }: ToteBagsShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<ToteFilter>("all");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Drag-to-scroll refs
  const isMouseDown = useRef(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);

  // Filter products based on selected tab
  const filteredProducts = useMemo(() => {
    if (activeFilter === "all") return products;
    if (activeFilter === "archival") {
      return products.filter((p) => p.slug === "archival-everyday-tote" || p.price > 1000);
    }
    return products.filter((p) => p.categorySlug === activeFilter);
  }, [products, activeFilter]);

  // Horizontal wheel scroll
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (e.shiftKey) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        const canScrollRight = el.scrollLeft < maxScroll - 2;
        const canScrollLeft = el.scrollLeft > 2;

        if ((e.deltaY > 0 && canScrollRight) || (e.deltaY < 0 && canScrollLeft)) {
          e.preventDefault();
          el.scrollBy({ left: e.deltaY * 1.2, behavior: "auto" });
          updateProgress();
        }
      }
    };

    const updateProgress = () => {
      const max = el.scrollWidth - el.clientWidth;
      setScrollProgress(max > 0 ? (el.scrollLeft / max) * 100 : 0);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("scroll", updateProgress, { passive: true });
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", updateProgress);
    };
  }, [filteredProducts]);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const offset = direction === "left" ? -400 : 400;
      scrollContainerRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    isMouseDown.current = true;
    dragStartX.current = e.pageX - scrollContainerRef.current.offsetLeft;
    dragScrollLeft.current = scrollContainerRef.current.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown.current || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - dragStartX.current) * 1.4;
    scrollContainerRef.current.scrollLeft = dragScrollLeft.current - walk;
  };

  const handleMouseUp = () => {
    isMouseDown.current = false;
  };

  return (
    <section
      id="tote-collection"
      className="w-full bg-[#FAF7F2] text-[#2B211B] py-14 md:py-20 border-t border-[#DCCDBB]/60 scroll-mt-20 relative overflow-hidden"
    >
      {/* Subtle organic atelier texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.22] select-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(127, 137, 80, 0.18) 1.2px, transparent 1.2px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 w-full max-w-[1720px] mx-auto px-5 sm:px-8 md:px-14 lg:px-20">
        {/* Section Header */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2B211B]/15 mb-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[11px] sm:text-[12px] uppercase tracking-[0.25em] font-medium text-[#58643C] mb-2.5">
              <span>CANVAS ATELIER</span>
              <span className="text-[#DE7C5A] text-xs">✦</span>
              <span className="text-[#2B211B]/60 font-normal">100% Heavyweight Cotton</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#2B211B] leading-[1.1]">
              Studio Canvas Art Totes.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#5C4A3E] mt-3 leading-relaxed max-w-xl">
              Screenprinted archival artwork on heavy ecru duck canvas. Reinforced handles, interior slip pocket,
              and ample volume for 16&quot; laptops and daily essentials. Flat ₹600.
            </p>
          </div>

          {/* Navigation Controls & Arrow Buttons */}
          <div className="flex items-center justify-between sm:justify-end gap-5">
            <div className="hidden sm:flex flex-col items-end text-right">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#5C4A3E] font-medium">
                {filteredProducts.length} Objects Available
              </span>
              <span className="text-[10px] text-[#2B211B]/50 font-sans mt-0.5">
                Drag or scroll to browse
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScroll("left")}
                aria-label="Previous tote bags"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#2B211B]/20 bg-white hover:bg-[#FAF2E8] flex items-center justify-center text-[#2B211B] hover:border-[#2B211B] transition-all shadow-2xs active:scale-95 cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => handleScroll("right")}
                aria-label="Next tote bags"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#2B211B]/20 bg-white hover:bg-[#FAF2E8] flex items-center justify-center text-[#2B211B] hover:border-[#2B211B] transition-all shadow-2xs active:scale-95 cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </header>

        {/* Filter Pills Row */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-6 select-none">
          {FILTER_PILLS.map((pill) => {
            const isActive = activeFilter === pill.key;
            return (
              <button
                key={pill.key}
                type="button"
                onClick={() => setActiveFilter(pill.key)}
                className={`px-4 py-1.5 rounded-full text-xs font-sans uppercase tracking-[0.16em] whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#2B211B] text-[#FFFDF8] font-semibold shadow-xs"
                    : "bg-white/80 hover:bg-white text-[#5C4A3E] hover:text-[#2B211B] border border-[#2B211B]/15"
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {/* Horizontal Swiping Product Track */}
        <div
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="flex gap-4 sm:gap-6 md:gap-7 overflow-x-auto hide-scrollbar pb-6 pt-2 items-stretch select-none cursor-grab active:cursor-grabbing touch-pan-x"
        >
          {filteredProducts.map((product) => (
            <div
              key={product.slug}
              className="w-[72vw] sm:w-[280px] md:w-[310px] lg:w-[330px] flex-shrink-0 flex flex-col"
            >
              <ProductCard product={product} />
            </div>
          ))}

          {/* Final "View Full Archive" Card */}
          <div className="w-[60vw] sm:w-[260px] md:w-[290px] flex-shrink-0 bg-white border border-[#2B211B]/15 p-6 sm:p-8 flex flex-col justify-between self-stretch rounded-none">
            <div className="flex items-center justify-between">
              <span className="w-8 h-8 rounded-full bg-[#FAF2E8] text-[#DE7C5A] flex items-center justify-center text-sm">
                ✦
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#58643C]">
                ₹600 FLAT
              </span>
            </div>

            <div className="my-auto py-6">
              <h3 className="font-serif text-2xl text-[#2B211B] leading-tight mb-2">
                All 18 Canvas Art Editions.
              </h3>
              <p className="font-sans text-xs text-[#5C4A3E] leading-relaxed">
                Discover botanical florals, anime illustrations, and archival 18oz carry pieces.
              </p>
            </div>

            <Link
              href="/category/canvas/"
              className="inline-flex items-center justify-between w-full py-3 px-4 bg-[#2B211B] hover:bg-[#DE7C5A] text-[#FFFDF8] text-[11px] font-sans uppercase tracking-[0.2em] font-semibold transition-colors duration-300"
            >
              <span>Explore All</span>
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* Scroll Progress Bar & Footer Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#2B211B]/10">
          <div className="flex items-center gap-4">
            <div className="w-32 sm:w-48 h-[2px] bg-[#2B211B]/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#2B211B] transition-all duration-150 ease-out"
                style={{ width: `${Math.max(20, scrollProgress)}%` }}
              />
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#5C4A3E]">
              Swipe or drag to explore
            </span>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="/category/canvas/"
              className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.22em] font-semibold text-[#2B211B] hover:text-[#DE7C5A] transition-colors pb-1 border-b border-[#2B211B] hover:border-[#DE7C5A]"
            >
              <span>View Canvas Collection</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
