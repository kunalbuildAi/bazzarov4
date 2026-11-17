"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  Check,
  X,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Layers,
  Compass,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";

export interface LookbookItem {
  slug: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  imageSrc: string;
  category?: string;
  material?: string;
  rating?: number;
  reviewCount?: number;
  stock?: number;
  x: number;
  y: number;
}

export interface LookbookScene {
  id: string;
  sceneNumber: string;
  label: string;
  season: string;
  location: string;
  image: string;
  tone: "cream" | "black";
  headline: string;
  description: string;
  stylingTip: string;
  materials: string[];
  palette: { name: string; hex: string }[];
  items: LookbookItem[];
}

interface LookbookInteractiveProps {
  scenes: LookbookScene[];
}

export function LookbookInteractive({ scenes }: LookbookInteractiveProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [activeHotspot, setActiveHotspot] = useState<{
    sceneId: string;
    itemSlug: string;
  } | null>(null);
  const [addedSlugs, setAddedSlugs] = useState<Record<string, boolean>>({});
  const [addedLooks, setAddedLooks] = useState<Record<string, boolean>>({});

  const { addToCart, openCart } = useStore();
  const popoverRef = useRef<HTMLDivElement | null>(null);

  // Close popover on escape or click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node) &&
        !(e.target as HTMLElement).closest(".hotspot-trigger")
      ) {
        setActiveHotspot(null);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveHotspot(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function handleAddItem(item: LookbookItem) {
    addToCart({
      productSlug: item.slug,
      name: item.name,
      price: item.price,
      currency: item.currency,
      imageSrc: item.imageSrc,
      size: "One Size",
      color: "Standard",
    });

    setAddedSlugs((prev) => ({ ...prev, [item.slug]: true }));
    openCart();

    window.setTimeout(() => {
      setAddedSlugs((prev) => ({ ...prev, [item.slug]: false }));
    }, 2000);
  }

  function handleAddEntireLook(scene: LookbookScene) {
    scene.items.forEach((item) => {
      addToCart({
        productSlug: item.slug,
        name: item.name,
        price: item.price,
        currency: item.currency,
        imageSrc: item.imageSrc,
        size: "One Size",
        color: "Standard",
      });
    });

    setAddedLooks((prev) => ({ ...prev, [scene.id]: true }));
    openCart();

    window.setTimeout(() => {
      setAddedLooks((prev) => ({ ...prev, [scene.id]: false }));
    }, 2500);
  }

  const visibleScenes =
    activeFilter === "all"
      ? scenes
      : scenes.filter((s) => s.id === activeFilter);

  return (
    <div className="space-y-16 md:space-y-24">
      {/* Editorial Filter Navigation */}
      <div className="sticky top-20 z-30 bg-cream/95 backdrop-blur-md py-4 border-y border-ink/10">
        <div className="flex items-center justify-between gap-4 overflow-x-auto no-scrollbar scroll-smooth">
          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-widest-plus text-ink/40 font-medium hidden sm:inline mr-2">
              Filter Look:
            </span>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("all");
                setActiveHotspot(null);
              }}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all whitespace-nowrap",
                activeFilter === "all"
                  ? "bg-ink text-cream shadow-sm"
                  : "bg-cream-dark/50 text-ink/70 hover:bg-cream-dark hover:text-ink"
              )}
            >
              All Looks ({scenes.length})
            </button>
            {scenes.map((scene) => (
              <button
                key={scene.id}
                type="button"
                onClick={() => {
                  setActiveFilter(scene.id);
                  setActiveHotspot(null);
                }}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all whitespace-nowrap flex items-center gap-1.5",
                  activeFilter === scene.id
                    ? "bg-ink text-cream shadow-sm"
                    : "bg-cream-dark/50 text-ink/70 hover:bg-cream-dark hover:text-ink"
                )}
              >
                <span>{scene.label}</span>
                <span
                  className={cn(
                    "text-micro px-1.5 py-0.5 rounded-full",
                    activeFilter === scene.id
                      ? "bg-cream/20 text-cream"
                      : "bg-ink/10 text-ink/60"
                  )}
                >
                  {scene.items.length}
                </span>
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-2 text-xs text-ink/50 whitespace-nowrap">
            <Sparkles size={14} className="text-red" />
            <span>Tap any marker on the photos to shop directly</span>
          </div>
        </div>
      </div>

      {/* Scenes List */}
      <div className="space-y-24 md:space-y-36">
        {visibleScenes.map((scene, sceneIndex) => {
          const isReverse = sceneIndex % 2 === 1;
          const activeItem = scene.items.find(
            (item) =>
              activeHotspot?.sceneId === scene.id &&
              activeHotspot?.itemSlug === item.slug
          );
          const isLookAdded = addedLooks[scene.id];
          const totalLookPrice = scene.items.reduce(
            (sum, item) => sum + item.price,
            0
          );

          return (
            <article
              key={scene.id}
              id={scene.id}
              className="scroll-mt-36 transition-all"
            >
              {/* Scene Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b border-ink/10">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-micro font-bold tracking-widest-plus uppercase bg-red/10 text-red border border-red/20">
                      {scene.sceneNumber}
                    </span>
                    <span className="text-[11px] uppercase tracking-widest-plus text-ink/50">
                      {scene.season}
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl md:text-5xl tracking-tight text-ink mt-2">
                    {scene.label}
                  </h2>
                </div>

                <div className="flex items-center gap-2 text-xs text-ink/60">
                  <Compass size={14} className="text-red/80 shrink-0" />
                  <span className="font-sans italic">{scene.location}</span>
                </div>
              </div>

              {/* Main Grid: Visual Frame + Editorial Narrative */}
              <div
                className={cn(
                  "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start",
                  isReverse && "lg:[&>*:first-child]:order-2"
                )}
              >
                {/* Visual Editorial Frame with Hotspots */}
                <div className="lg:col-span-7">
                  <div className="relative rounded-brand overflow-hidden shadow-lg border border-ink/10 bg-cream-dark/40 group aspect-[4/3] md:aspect-[16/11]">
                    <Image
                      src={scene.image}
                      alt={scene.label}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      priority={sceneIndex === 0}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-black/20 pointer-events-none" />

                    {/* Hotspots Overlay */}
                    {scene.items.map((item) => {
                      const isActive =
                        activeHotspot?.sceneId === scene.id &&
                        activeHotspot?.itemSlug === item.slug;

                      return (
                        <div
                          key={item.slug}
                          className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                          style={{ left: `${item.x}%`, top: `${item.y}%` }}
                        >
                          {/* Pulsing Trigger Button */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveHotspot(
                                isActive
                                  ? null
                                  : { sceneId: scene.id, itemSlug: item.slug }
                              );
                            }}
                            aria-label={`Shop ${item.name} (${formatPrice(item.price)})`}
                            className={cn(
                              "hotspot-trigger group/btn relative flex items-center justify-center size-9 sm:size-10 rounded-full transition-all duration-300",
                              "bg-cream/95 text-ink shadow-[0_4px_16px_rgba(20,18,15,0.25)] border border-ink/20",
                              "hover:scale-110 hover:bg-cream",
                              isActive && "scale-110 bg-red text-cream border-red shadow-[0_0_20px_rgba(168,25,46,0.6)]"
                            )}
                          >
                            {/* Radar Ping Animation */}
                            <span
                              className={cn(
                                "absolute -inset-1 rounded-full animate-ping opacity-60 pointer-events-none",
                                isActive ? "bg-red" : "bg-cream"
                              )}
                            />

                            {isActive ? (
                              <X size={16} strokeWidth={2.5} />
                            ) : (
                              <Plus
                                size={18}
                                strokeWidth={2.2}
                                className="group-hover/btn:rotate-90 transition-transform duration-300"
                              />
                            )}
                          </button>
                        </div>
                      );
                    })}

                    {/* Floating Product Popover Card */}
                    {activeItem && (
                      <div
                        ref={popoverRef}
                        className={cn(
                          "absolute z-30 max-w-[280px] sm:max-w-[320px] w-full p-4 rounded-brand transition-all duration-300",
                          "bg-cream/95 backdrop-blur-xl border border-ink/15 shadow-[0_12px_36px_rgba(20,18,15,0.28)]",
                          "animate-in fade-in zoom-in-95"
                        )}
                        style={{
                          left: `${Math.min(Math.max(activeItem.x, 24), 76)}%`,
                          top: activeItem.y > 60 ? `${activeItem.y - 10}%` : `${activeItem.y + 10}%`,
                          transform: activeItem.y > 60 ? "translate(-50%, -100%)" : "translate(-50%, 0)",
                        }}
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative size-16 sm:size-20 bg-cream-dark rounded-brand overflow-hidden shrink-0 border border-ink/10">
                            <Image
                              src={activeItem.imageSrc}
                              alt={activeItem.name}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-micro uppercase tracking-widest-plus font-bold text-red">
                                Bazzaro Atelier
                              </span>
                              <button
                                type="button"
                                onClick={() => setActiveHotspot(null)}
                                className="text-ink/40 hover:text-ink transition-colors p-0.5"
                                aria-label="Close preview"
                              >
                                <X size={14} />
                              </button>
                            </div>

                            <Link
                              href={`/product/${activeItem.slug}/`}
                              className="block font-sans text-sm text-ink hover:text-red transition-colors truncate mt-0.5"
                            >
                              {activeItem.name}
                            </Link>

                            <div className="flex items-baseline gap-2 mt-1">
                              <span className="text-sm font-semibold text-ink">
                                {formatPrice(activeItem.price, activeItem.currency)}
                              </span>
                              {activeItem.compareAtPrice &&
                                activeItem.compareAtPrice > activeItem.price && (
                                  <span className="text-[11px] text-ink/40 line-through">
                                    {formatPrice(activeItem.compareAtPrice, activeItem.currency)}
                                  </span>
                                )}
                              <span className="text-micro font-bold uppercase text-red bg-red/10 px-1 py-0.2 rounded">
                                50% Off
                              </span>
                            </div>

                            {activeItem.rating && (
                              <div className="flex items-center gap-1 mt-1 text-[11px] text-ink/60">
                                <Star size={11} className="fill-amber-500 text-amber-500" />
                                <span>{activeItem.rating}</span>
                                {activeItem.reviewCount && (
                                  <span className="text-ink/40">
                                    ({activeItem.reviewCount})
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-ink/10 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleAddItem(activeItem)}
                            className={cn(
                              "flex-1 h-9 px-3 rounded-brand text-xs font-semibold tracking-wide flex items-center justify-center gap-1.5 transition-all",
                              addedSlugs[activeItem.slug]
                                ? "bg-green-700 text-white"
                                : "bg-ink text-cream hover:bg-ink-soft active:scale-95"
                            )}
                          >
                            {addedSlugs[activeItem.slug] ? (
                              <>
                                <Check size={14} />
                                <span>Added to Bag</span>
                              </>
                            ) : (
                              <>
                                <ShoppingBag size={14} />
                                <span>Add to Bag</span>
                              </>
                            )}
                          </button>

                          <Link
                            href={`/product/${activeItem.slug}/`}
                            className="size-9 rounded-brand border border-ink/20 flex items-center justify-center text-ink/70 hover:text-ink hover:border-ink hover:bg-cream-dark/50 transition-colors shrink-0"
                            title="View Full Product Page"
                          >
                            <ArrowRight size={15} />
                          </Link>
                        </div>
                      </div>
                    )}

                    {/* Bottom Frame Badge */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-cream/90 pointer-events-none">
                      <span className="font-sans tabular-nums bg-ink/70 backdrop-blur-md px-2.5 py-1 rounded">
                        {scene.items.length} Shoppable Pieces in this Scene
                      </span>
                      <span className="hidden sm:inline bg-ink/70 backdrop-blur-md px-2.5 py-1 rounded font-sans tabular-nums">
                        100% 16oz Heavyweight Canvas
                      </span>
                    </div>
                  </div>
                </div>

                {/* Editorial Narrative & Pieces Shelf */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl text-ink leading-snug">
                      &ldquo;{scene.headline}&rdquo;
                    </h3>
                    <p className="text-sm text-ink/75 mt-3 leading-relaxed">
                      {scene.description}
                    </p>

                    {/* Styling Tip Card */}
                    <div className="mt-5 p-3.5 bg-cream-dark/50 rounded-brand border border-ink/10 flex items-start gap-3">
                      <Sparkles size={16} className="text-red shrink-0 mt-0.5" />
                      <div>
                        <span className="text-micro uppercase font-bold tracking-widest-plus text-ink/60 block">
                          Styling Direction
                        </span>
                        <p className="text-xs text-ink/80 mt-0.5 leading-relaxed">
                          {scene.stylingTip}
                        </p>
                      </div>
                    </div>

                    {/* Palette & Craft Badges */}
                    <div className="mt-6 pt-5 border-t border-ink/10 grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-micro uppercase tracking-widest-plus text-ink/50 font-bold block mb-2">
                          Scene Palette
                        </span>
                        <div className="flex items-center gap-2">
                          {scene.palette.map((p) => (
                            <span
                              key={p.name}
                              title={`${p.name} (${p.hex})`}
                              className="size-5 rounded-full border border-ink/20 shadow-xs cursor-help transition-transform hover:scale-110"
                              style={{ backgroundColor: p.hex }}
                            />
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-micro uppercase tracking-widest-plus text-ink/50 font-bold block mb-1">
                          Craft Specs
                        </span>
                        <span className="text-xs text-ink/80 font-medium">
                          Reinforced 16oz Handloom
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* "In this Look" Shelf */}
                  <div className="mt-4 pt-4 border-t border-ink/10">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs uppercase font-bold tracking-widest-plus text-ink/70 flex items-center gap-1.5">
                        <Layers size={13} />
                        Featured Pieces
                      </span>
                      <span className="text-xs text-ink/50 font-sans tabular-nums">
                        ₹600 each
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {scene.items.map((item) => {
                        const isAdded = addedSlugs[item.slug];
                        const isHighlighted =
                          activeHotspot?.sceneId === scene.id &&
                          activeHotspot?.itemSlug === item.slug;

                        return (
                          <div
                            key={item.slug}
                            className={cn(
                              "flex items-center justify-between gap-3 p-2.5 rounded-brand transition-all border",
                              isHighlighted
                                ? "bg-cream-dark/90 border-red/40 shadow-xs"
                                : "bg-cream/60 hover:bg-cream-dark/50 border-ink/10"
                            )}
                          >
                            <Link
                              href={`/product/${item.slug}/`}
                              className="flex items-center gap-3 min-w-0 flex-1 group"
                            >
                              <div className="relative size-12 rounded-brand overflow-hidden bg-cream-dark shrink-0 border border-ink/10">
                                <Image
                                  src={item.imageSrc}
                                  alt={item.name}
                                  fill
                                  sizes="48px"
                                  className="object-cover group-hover:scale-105 transition-transform"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-medium text-ink group-hover:text-red transition-colors truncate">
                                  {item.name}
                                </p>
                                <p className="text-[11px] text-ink/50">
                                  {formatPrice(item.price, item.currency)}
                                </p>
                              </div>
                            </Link>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveHotspot({
                                    sceneId: scene.id,
                                    itemSlug: item.slug,
                                  });
                                }}
                                className="px-2 py-1 text-micro uppercase tracking-wider rounded border border-ink/20 text-ink/60 hover:text-ink hover:border-ink transition-colors"
                              >
                                Locate
                              </button>

                              <button
                                type="button"
                                onClick={() => handleAddItem(item)}
                                aria-label={`Add ${item.name} to bag`}
                                className={cn(
                                  "size-7 rounded-brand flex items-center justify-center transition-all",
                                  isAdded
                                    ? "bg-green-700 text-white"
                                    : "bg-ink text-cream hover:bg-ink-soft active:scale-95"
                                )}
                              >
                                {isAdded ? <Check size={13} /> : <Plus size={14} />}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Bundle Action: Add Entire Look */}
                    <div className="mt-4 pt-3 border-t border-ink/10 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-micro uppercase font-bold tracking-widest-plus text-ink/50 block">
                          Curated Set ({scene.items.length} pieces)
                        </span>
                        <span className="text-sm font-sans font-semibold text-ink">
                          {formatPrice(totalLookPrice)} Total
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddEntireLook(scene)}
                        className={cn(
                          "px-4 py-2 rounded-brand text-xs font-semibold tracking-wide flex items-center gap-2 transition-all shadow-sm",
                          isLookAdded
                            ? "bg-green-700 text-white"
                            : "bg-red text-cream hover:bg-red/90 active:scale-95"
                        )}
                      >
                        {isLookAdded ? (
                          <>
                            <Check size={14} />
                            <span>Entire Look Added!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag size={14} />
                            <span>Add Entire Look to Bag</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Atelier Craftsmanship & Delivery Guarantees */}
      <section className="mt-20 pt-12 border-t border-ink/15">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-brand bg-cream-dark/30 border border-ink/10 space-y-2">
            <div className="size-9 rounded-full bg-cream flex items-center justify-center text-red border border-ink/10 mb-3">
              <ShieldCheck size={18} />
            </div>
            <h4 className="font-serif text-lg text-ink">
              100% Unbleached Heavyweight Cotton
            </h4>
            <p className="text-xs text-ink/70 leading-relaxed">
              Every tote featured in this lookbook is crafted from 450 GSM canvas with box-stitched handles designed to comfortably carry 15kg.
            </p>
          </div>

          <div className="p-6 rounded-brand bg-cream-dark/30 border border-ink/10 space-y-2">
            <div className="size-9 rounded-full bg-cream flex items-center justify-center text-red border border-ink/10 mb-3">
              <Truck size={18} />
            </div>
            <h4 className="font-serif text-lg text-ink">
              Complimentary Shipping
            </h4>
            <p className="text-xs text-ink/70 leading-relaxed">
              Dispatched with tracked door-to-door courier service across India. Free shipping on all orders ₹999+ (or ₹149 flat).
            </p>
          </div>

          <div className="p-6 rounded-brand bg-cream-dark/30 border border-ink/10 space-y-2">
            <div className="size-9 rounded-full bg-cream flex items-center justify-center text-red border border-ink/10 mb-3">
              <RotateCcw size={18} />
            </div>
            <h4 className="font-serif text-lg text-ink">
              Limited Edition Runs
            </h4>
            <p className="text-xs text-ink/70 leading-relaxed">
              Screen-printed in small atelier batches to ensure intense pigment depth and prevent overproduction.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
