"use client";
 
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useStore } from "@/lib/store";

interface ObsessionItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  packshot: string;
  worn: string;
  tag?: string;
  slug: string;
  category?: "jewellery" | "totes";
}

const OBSESSIONS: ObsessionItem[] = [
  {
    id: "obs-1",
    name: "Croissant Dôme Chunky Hoops",
    subtitle: "Waterproof 316L Steel",
    price: 1299,
    packshot: "/images/products/croissant-dome-hoops.jpg",
    worn: "/images/products/croissant-dome-hoops-2.jpg",
    tag: "Vol. I · 316L Steel",
    slug: "croissant-dome-hoops",
    category: "jewellery",
  },
  {
    id: "obs-2",
    name: "Goccia Teardrop Statement Hoops",
    subtitle: "Waterproof 316L Steel",
    price: 1199,
    packshot: "/images/products/goccia-teardrop-hoops.jpg",
    worn: "/images/products/goccia-teardrop-hoops-2.jpg",
    tag: "Trending",
    slug: "goccia-teardrop-hoops",
    category: "jewellery",
  },
  {
    id: "obs-5",
    name: "Botanical Canvas Tote",
    subtitle: "Heavyweight Studio Canvas",
    price: 600,
    packshot: "/images/products/botanical-blush-tote.jpg",
    worn: "/images/tote_hero.jpg",
    tag: "Art Studio Tote",
    slug: "botanical-blush-tote",
    category: "totes",
  },
  {
    id: "obs-3",
    name: "Solaris Fan Tassel Drop Earrings",
    subtitle: "Art Deco Radiance",
    price: 1299,
    packshot: "/images/products/solaris-fan-tassel-drops.jpg",
    worn: "/images/products/solaris-fan-tassel-drops-2.jpg",
    tag: "Evening Statement",
    slug: "solaris-fan-tassel-drops",
    category: "jewellery",
  },
  {
    id: "obs-6",
    name: "The 18oz Archival Carry Tote",
    subtitle: "Duck Canvas & Brass Hardware",
    price: 2100,
    packshot: "/images/tote_packshot.jpg",
    worn: "/images/tote_campaign_wide.jpg",
    tag: "18oz Heavy Duck",
    slug: "archival-everyday-tote",
    category: "totes",
  },
  {
    id: "obs-4",
    name: "Fleur Baroque Pearl Drop Earrings",
    subtitle: "Natural Freshwater Pearl",
    price: 1399,
    packshot: "/images/products/fleur-baroque-pearl-drops.jpg",
    worn: "/images/products/fleur-baroque-pearl-drops-2.jpg",
    tag: "Atelier Pearl",
    slug: "fleur-baroque-pearl-drops",
    category: "jewellery",
  },
  {
    id: "obs-7",
    name: "Rosa Floral Tote",
    subtitle: "Heritage Rose Screenprint",
    price: 600,
    packshot: "/images/products/rosa-floral-tote.jpg",
    worn: "/images/products/rosa-floral-tote-2.jpg",
    tag: "₹600 Flat",
    slug: "rosa-floral-tote",
    category: "totes",
  },
  {
    id: "obs-8",
    name: "Penguin Parade Tote",
    subtitle: "Whimsical Illustrated Canvas",
    price: 600,
    packshot: "/images/products/penguin-parade-tote.jpg",
    worn: "/images/products/penguin-parade-tote-2.jpg",
    tag: "Best Seller",
    slug: "penguin-parade-tote",
    category: "totes",
  },
];

export function CurrentObsessions() {
  const [activeFilter, setActiveFilter] = useState<"all" | "jewellery" | "totes">("all");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { wishlist, toggleWishlist } = useStore();
  const [scrollProgress, setScrollProgress] = useState(0);

  // Drag-to-scroll state
  const isMouseDown = useRef(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);
  const hasDragged = useRef(false);

  // 1. Mouse wheel horizontal scroll handler:
  // Allows vertical wheel to scroll items horizontally when hovered,
  // but lets vertical page scroll continue when reaching the ends.
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (e.shiftKey) return; // Native horizontal scroll when shift is held

      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        const canScrollRight = el.scrollLeft < maxScroll - 2;
        const canScrollLeft = el.scrollLeft > 2;

        if ((e.deltaY > 0 && canScrollRight) || (e.deltaY < 0 && canScrollLeft)) {
          e.preventDefault();
          el.scrollBy({ left: e.deltaY * 1.3, behavior: "auto" });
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
  }, []);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const offset = direction === "left" ? -460 : 460;
      scrollContainerRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  // 2. Mouse Drag-to-Scroll handlers for desktop
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    isMouseDown.current = true;
    hasDragged.current = false;
    dragStartX.current = e.pageX - scrollContainerRef.current.offsetLeft;
    dragScrollLeft.current = scrollContainerRef.current.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown.current || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - dragStartX.current) * 1.5;
    if (Math.abs(walk) > 8) {
      hasDragged.current = true;
    }
    scrollContainerRef.current.scrollLeft = dragScrollLeft.current - walk;
  };

  const handleMouseUp = () => {
    isMouseDown.current = false;
  };

  const visibleItems = activeFilter === "all"
    ? OBSESSIONS
    : OBSESSIONS.filter((item) => item.category === activeFilter);

  return (
    <section id="obsessions" className="w-full bg-canvas text-ink py-12 md:py-16 overflow-x-hidden border-t border-line/40 scroll-mt-24">
      {/* Header Section */}
      <header className="px-6 md:px-14 lg:px-20 max-w-[1720px] mx-auto w-full mb-8 md:mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-line/60">
          <div>
            <div className="flex items-center gap-2.5 text-[11px] md:text-[12px] uppercase tracking-[0.28em] font-medium text-brand-cocoa mb-3">
              <span>Popular Picks</span>
              <span className="text-brand-caramel text-xs">✦</span>
              <span className="text-ink/70 font-normal">Best Sellers</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-normal tracking-tight text-ink leading-[1.08]">
              Objects in rotation.
            </h2>

            {/* Quick Category Filter Tabs */}
            <div className="flex items-center gap-2 mt-5">
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className={`px-3.5 py-1 rounded-full text-xs font-sans uppercase tracking-[0.16em] transition-all cursor-pointer ${
                  activeFilter === "all"
                    ? "bg-brand-espresso text-[#FFFDF8] font-semibold shadow-xs"
                    : "bg-surface border border-line text-muted hover:text-ink hover:border-brand-cocoa"
                }`}
              >
                All ({OBSESSIONS.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter("jewellery")}
                className={`px-3.5 py-1 rounded-full text-xs font-sans uppercase tracking-[0.16em] transition-all cursor-pointer ${
                  activeFilter === "jewellery"
                    ? "bg-brand-espresso text-[#FFFDF8] font-semibold shadow-xs"
                    : "bg-surface border border-line text-muted hover:text-ink hover:border-brand-cocoa"
                }`}
              >
                Fine anti-tarnish stainless steel (4)
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter("totes")}
                className={`px-3.5 py-1 rounded-full text-xs font-sans uppercase tracking-[0.16em] transition-all cursor-pointer ${
                  activeFilter === "totes"
                    ? "bg-brand-espresso text-[#FFFDF8] font-semibold shadow-xs"
                    : "bg-surface border border-line text-muted hover:text-ink hover:border-brand-cocoa"
                }`}
              >
                Canvas Totes (4)
              </button>
            </div>
          </div>

          {/* Editorial caption & scroll prompt */}
          <div className="flex items-center gap-6">
            <p className="text-xs tracking-widest uppercase text-muted hidden sm:block">
              Hover for on-body scale &middot; Drag or scroll to explore
            </p>
            <div className="flex items-center gap-2 text-ink">
              <button
                type="button"
                onClick={() => handleScroll("left")}
                aria-label="Previous items"
                className="w-11 h-11 rounded-full border border-line bg-canvas hover:bg-surface flex items-center justify-center text-ink hover:border-brand-cocoa hover:text-brand-cocoa transition-all shadow-xs active:scale-95 cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => handleScroll("right")}
                aria-label="Next items"
                className="w-11 h-11 rounded-full border border-line bg-canvas hover:bg-surface flex items-center justify-center text-ink hover:border-brand-cocoa hover:text-brand-cocoa transition-all shadow-xs active:scale-95 cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Horizontal Irregular Rhythm Product Gallery */}
      <div className="w-full pl-6 md:pl-14 lg:pl-20">
        <div
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="flex gap-7 md:gap-10 lg:gap-12 overflow-x-auto hide-scrollbar pb-6 pr-12 md:pr-24 items-start select-none cursor-grab active:cursor-grabbing touch-pan-x"
        >
          {visibleItems.map((item, idx) => {
            const isWishlisted = wishlist.includes(item.slug);
            const isFirst = idx === 0;
            const isSecond = idx === 1;
            const isFourth = idx === 3;

            const widthClass = isFirst
              ? "w-[84vw] sm:w-[420px] md:w-[480px] lg:w-[530px]"
              : isSecond
              ? "w-[80vw] sm:w-[340px] md:w-[380px] lg:w-[420px] mt-0 md:mt-8"
              : isFourth
              ? "w-[80vw] sm:w-[330px] md:w-[370px] lg:w-[410px] mt-0 md:mt-10"
              : "w-[80vw] sm:w-[350px] md:w-[390px] lg:w-[430px]";

            return (
              <article key={item.id} className={`group relative flex-shrink-0 cursor-pointer ${widthClass}`}>
                {/* 100% full-card clickable anchor overlay (prevent click when dragged) */}
                <Link
                  href={`/product/${item.slug}/`}
                  aria-label={`View ${item.name}`}
                  onClick={(e) => {
                    if (hasDragged.current) {
                      e.preventDefault();
                    }
                  }}
                  className="absolute inset-0 z-10 focus-visible:outline-none"
                />

                {/* Image Container */}
                <div className="relative w-full aspect-[4/5] bg-surface overflow-hidden">
                  <div className="relative block w-full h-full">
                    {/* Still life packshot */}
                    <Image
                      src={item.packshot}
                      alt={`${item.name} packshot`}
                      className="product-img-packshot absolute inset-0 w-full h-full object-cover object-center"
                      fill
                      sizes="480px"
                    />
                    {/* On-body scale shot (reveals on hover) */}
                    <Image
                      src={item.worn}
                      alt={`${item.name} worn on body`}
                      className="product-img-worn absolute inset-0 w-full h-full object-cover object-center opacity-0"
                      fill
                      sizes="480px"
                    />
                  </div>

                  {/* Wishlist Action: z-20 sits above the full-card link */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleWishlist(item.slug);
                    }}
                    aria-label={`Save ${item.name} to wishlist`}
                    className="wishlist-btn absolute top-5 right-5 w-10 h-10 rounded-full bg-ivory/90 backdrop-blur-sm text-ink flex items-center justify-center hover:bg-ivory hover:scale-105 shadow-sm transition-transform z-20 cursor-pointer"
                  >
                    <svg
                      className={`w-4 h-4 stroke-current transition-colors ${
                        isWishlisted ? "fill-brand-cocoa text-brand-cocoa" : "fill-transparent hover:fill-current"
                      }`}
                      viewBox="0 0 24 24"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>

                  {/* Editorial badge note */}
                  {item.tag && (
                    <span className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-ink bg-peach-light/95 border border-peach/50 backdrop-blur-sm px-2.5 py-1 z-10 pointer-events-none shadow-2xs">
                      {item.tag}
                    </span>
                  )}
                </div>

                {/* Meta: Name + INR Price */}
                <div className="mt-5 flex items-baseline justify-between gap-4 pointer-events-none">
                  <div className="flex-1">
                    <h3 className="font-serif text-xl md:text-2xl text-ink font-normal tracking-normal group-hover:text-brand-cocoa transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-[11px] uppercase tracking-widest text-muted mt-1 font-sans">{item.subtitle}</p>
                  </div>
                  <span className="font-sans text-lg md:text-xl text-ink tracking-tight font-bold">
                    ₹{item.price.toLocaleString("en-IN")}
                  </span>
                </div>
              </article>
            );
          })}

          {/* Teaser Editorial Tile at edge of track */}
          <div className="flex-shrink-0 w-[60vw] sm:w-[280px] md:w-[320px] aspect-[4/5] bg-surface/60 border border-line flex flex-col justify-between p-8 md:p-10 self-center">
            <div className="text-brand-caramel text-2xl">✦</div>
            <div>
              <p className="font-serif text-2xl text-ink leading-snug">
                Curated daily in numbered drops.
              </p>
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-brand-cocoa mt-6 hover:text-ink transition-colors pb-1 border-b border-brand-cocoa"
              >
                View All Objects &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Subtle Horizontal Scroll Indicator */}
        <div className="pr-6 md:pr-14 lg:pr-20 max-w-[1720px] mt-2 mb-2 flex items-center gap-4">
          <div className="w-36 sm:w-56 h-[2px] bg-line/60 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-cocoa transition-all duration-150 ease-out"
              style={{ width: `${Math.max(25, scrollProgress)}%` }}
            />
          </div>
          <span className="text-[10px] uppercase tracking-widest text-muted">
            Drag, swipe, or use arrows
          </span>
        </div>
      </div>
    </section>
  );
}
