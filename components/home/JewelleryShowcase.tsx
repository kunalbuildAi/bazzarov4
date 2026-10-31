"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Sparkles, ShieldCheck, Droplets } from "lucide-react";
import { Product } from "@/lib/types";
import { ProductCard } from "@/components/ui/ProductCard";

interface JewelleryShowcaseProps {
  products: Product[];
}

type JewelleryFilter = "all" | "chunky-hoops" | "drops" | "huggies-studs" | "under-1000";

const FILTER_PILLS: { key: JewelleryFilter; label: string }[] = [
  { key: "all", label: "All Earrings (17)" },
  { key: "chunky-hoops", label: "Chunky Hoops" },
  { key: "drops", label: "Statement Drops" },
  { key: "huggies-studs", label: "Huggies & Studs" },
  { key: "under-1000", label: "Under ₹1,000" },
];

export function JewelleryShowcase({ products }: JewelleryShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<JewelleryFilter>("all");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Drag-to-scroll refs
  const isMouseDown = useRef(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);

  const filteredProducts = useMemo(() => {
    if (activeFilter === "all") return products;
    if (activeFilter === "under-1000") {
      return products.filter((p) => p.price < 1000);
    }
    if (activeFilter === "chunky-hoops") {
      return products.filter(
        (p) =>
          p.slug.includes("hoop") &&
          !p.slug.includes("drop") &&
          !p.slug.includes("huggie")
      );
    }
    if (activeFilter === "drops") {
      return products.filter((p) => p.slug.includes("drop"));
    }
    if (activeFilter === "huggies-studs") {
      return products.filter(
        (p) =>
          p.slug.includes("huggie") ||
          p.slug.includes("stud") ||
          p.slug.includes("station")
      );
    }
    return products;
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
      id="jewellery-collection"
      className="w-full bg-[#FAF8F5] text-[#2B211B] py-14 md:py-20 border-t border-[#DCCDBB]/60 scroll-mt-20 relative overflow-hidden"
    >
      {/* Subtle luxury atelier dot-grid background overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.25] select-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(138, 109, 79, 0.2) 1.2px, transparent 1.2px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 w-full max-w-[1720px] mx-auto px-5 sm:px-8 md:px-14 lg:px-20">
        {/* Section Header */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2B211B]/15 mb-8">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5 text-[11px] sm:text-[12px] uppercase tracking-[0.25em] font-medium text-[#8C6D46] mb-2.5">
              <span>WATERPROOF JOAILLERIE</span>
              <span className="text-[#DE7C5A] text-xs">✦</span>
              <span className="text-[#2B211B]/60 font-normal">316L Surgical Stainless Steel</span>
              <span className="inline-flex items-center gap-1 text-[10px] bg-[#8C6D46]/10 text-[#8C6D46] px-2 py-0.5 rounded-full font-medium tracking-normal">
                <Droplets size={11} /> 100% Shower-Safe
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#2B211B] leading-[1.1]">
              Sculptural Earring Editions.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#5C4A3E] mt-3 leading-relaxed max-w-xl">
              Engineered with hypoallergenic 316L stainless steel and vacuum PVD 18K gold.
              Featherlight hollow form, anti-tarnish, sweatproof, and guaranteed zero green skin.
            </p>
          </div>

          {/* Navigation Controls & Arrow Buttons */}
          <div className="flex items-center justify-between sm:justify-end gap-5">
            <div className="hidden sm:flex flex-col items-end text-right">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#5C4A3E] font-medium">
                {filteredProducts.length} Earrings Available
              </span>
              <span className="text-[10px] text-[#2B211B]/50 font-sans mt-0.5">
                Drag or scroll to explore
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScroll("left")}
                aria-label="Previous earrings"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#2B211B]/20 bg-white hover:bg-[#FAF2E8] flex items-center justify-center text-[#2B211B] hover:border-[#2B211B] transition-all shadow-2xs active:scale-95 cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => handleScroll("right")}
                aria-label="Next earrings"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#2B211B]/20 bg-white hover:bg-[#FAF2E8] flex items-center justify-center text-[#2B211B] hover:border-[#2B211B] transition-all shadow-2xs active:scale-95 cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </header>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {FILTER_PILLS.map((pill) => {
            const isActive = activeFilter === pill.key;
            return (
              <button
                key={pill.key}
                type="button"
                onClick={() => setActiveFilter(pill.key)}
                className={`px-4 py-2 rounded-full text-xs font-sans tracking-[0.1em] uppercase whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#2B211B] text-[#FFF9EF] font-medium shadow-xs"
                    : "bg-white/80 text-[#2B211B]/70 border border-[#2B211B]/15 hover:border-[#2B211B]/40 hover:text-[#2B211B]"
                }`}
              >
                {pill.label}
              </button>
            );
          })}
          <Link
            href="/category/jewellery/"
            className="ml-auto hidden md:inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#8C6D46] hover:text-[#2B211B] font-medium transition-colors"
          >
            <span>View All in Gallery</span>
            <ChevronRight size={13} />
          </Link>
        </div>

        {/* Drag-to-scroll horizontal container */}
        <div
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="flex gap-4 sm:gap-6 overflow-x-auto pb-8 pt-2 scrollbar-none cursor-grab active:cursor-grabbing select-none"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {filteredProducts.map((product) => (
            <div
              key={product.slug}
              className="w-[260px] sm:w-[290px] md:w-[320px] flex-shrink-0"
              style={{ scrollSnapAlign: "start" }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* Scroll Progress Bar & Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#2B211B]/10">
          <div className="w-full sm:w-64 h-1 bg-[#2B211B]/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#8C6D46] transition-all duration-150"
              style={{ width: `${Math.max(12, scrollProgress)}%` }}
            />
          </div>

          <div className="flex items-center gap-6 text-xs text-[#5C4A3E]">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-[#8C6D46]" />
              Hypoallergenic &amp; Lead-Free
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles size={14} className="text-[#DE7C5A]" />
              Complimentary Shipping Above ₹999
            </span>
          </div>

          <Link
            href="/category/jewellery/"
            className="text-xs uppercase tracking-[0.18em] font-medium text-[#2B211B] hover:text-[#8C6D46] underline underline-offset-4 transition-colors"
          >
            Explore All 17 Earrings →
          </Link>
        </div>
      </div>
    </section>
  );
}
