"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Check, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";

interface AddonItem {
  id: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  description: string;
  imageSrc: string;
  productSlug: string;
}

const JEWELLERY_ADDONS: AddonItem[] = [
  {
    id: "addon-shine-cloth",
    name: "Anti-Tarnish Microfibre Lustre Cloth",
    price: 199,
    compareAtPrice: 350,
    description: "Treated cotton flannel that restores 18K 18K PVD gold stainless steel brilliance safely.",
    imageSrc: "/images/products/croissant-dome-hoops.jpg",
    productSlug: "croissant-dome-hoops",
  },
  {
    id: "addon-travel-roll",
    name: "Atelier Suede Travel Jewellery Roll",
    price: 499,
    compareAtPrice: 799,
    description: "Compact roll with ring loops and earring holes lined in soft micro-suede.",
    imageSrc: "/images/products/corda-braided-rope-hoops.jpg",
    productSlug: "corda-braided-rope-hoops",
  },
  {
    id: "addon-stacking-band",
    name: "Riviera Ribbed anti-tarnish stainless steel Huggies",
    price: 849,
    compareAtPrice: 1550,
    description: "Fluted micro-hoops designed to pair seamlessly in multi-pierced ears.",
    imageSrc: "/images/products/riviera-ribbed-huggies.jpg",
    productSlug: "riviera-ribbed-huggies",
  },
];

const CANVAS_ADDONS: AddonItem[] = [
  {
    id: "addon-pouch",
    name: "Canvas Organizer Coin & Key Pouch",
    price: 249,
    compareAtPrice: 399,
    description: "Keeps keys, cards, and small daily essentials contained inside your tote.",
    imageSrc: "/images/products/classic-canvas-mockup-tote.jpg",
    productSlug: "classic-canvas-mockup-tote",
  },
  {
    id: "addon-cleaner",
    name: "Studio Canvas Care & Spot Cleaner",
    price: 199,
    compareAtPrice: 299,
    description: "Gentle non-toxic cleaner formulated for heavyweight cotton canvas.",
    imageSrc: "/images/products/artists-canvas-mockup-tote.jpg",
    productSlug: "artists-canvas-mockup-tote",
  },
  {
    id: "addon-strap",
    name: "Extra Cotton Webbing Strap Extender",
    price: 299,
    compareAtPrice: 450,
    description: "Wide natural cotton webbing with antique finish brass clasps.",
    imageSrc: "/images/products/rustic-bloom-tote.jpg",
    productSlug: "rustic-bloom-tote",
  },
];

export function ProductAddons({ product }: { product: Product }) {
  const { addToCart, openCart } = useStore();
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const isJewellery =
    product.categorySlug === "jewellery" ||
    product.categorySlug === "accessories" ||
    /earrings|ring|pendant|necklace|cuff|bracelet/i.test(product.slug);

  const addonPool = isJewellery ? JEWELLERY_ADDONS : CANVAS_ADDONS;
  const filteredAddons = addonPool
    .filter((addon) => addon.productSlug !== product.slug)
    .slice(0, 2);

  function handleAdd(item: AddonItem) {
    addToCart({
      productSlug: item.productSlug,
      name: item.name,
      price: item.price,
      currency: "INR",
      imageSrc: item.imageSrc,
      size: "One Size",
      color: "Default",
    });

    setAddedIds((prev) => ({ ...prev, [item.id]: true }));
    openCart();

    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [item.id]: false }));
    }, 2500);
  }

  // Complete The Look bundle feature (Salty pattern adapted for luxury atelier)
  const bundleCompanion = filteredAddons[0];
  const bundleCombinedPrice = bundleCompanion
    ? Math.round((product.price + bundleCompanion.price) * 0.9) // 10% bundle discount
    : null;

  function handleAddBundle() {
    if (!bundleCompanion) return;
    // Add main product
    addToCart({
      productSlug: product.slug,
      name: product.name,
      price: product.price,
      currency: product.currency,
      size: product.sizes[0] || "One Size",
      color: product.colors[0] || "Default",
    });
    // Add companion with bundle discount
    addToCart({
      productSlug: bundleCompanion.productSlug,
      name: `${bundleCompanion.name} (Atelier Bundle)`,
      price: Math.round(bundleCompanion.price * 0.9),
      currency: "INR",
      imageSrc: bundleCompanion.imageSrc,
      size: "One Size",
      color: "Default",
    });
    openCart();
  }

  return (
    <div className="my-6 border-t border-line/60 pt-6 space-y-4">
      {/* Complete the Look Atelier Bundle Box */}
      {bundleCompanion && (
        <div className="p-3.5 bg-peach-light/30 border border-peach/60 rounded-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-brand-cocoa font-semibold">
              <Sparkles className="size-3 text-brand-caramel" /> Complete The Look · Save 10%
            </span>
            <span className="text-[10px] text-muted">Curated Atelier Pair</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-medium text-ink truncate">
                {product.name} + {bundleCompanion.name}
              </p>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-xs font-bold text-ink">
                  {formatPrice(bundleCombinedPrice ?? 0)}
                </span>
                <span className="text-[11px] text-muted line-through">
                  {formatPrice(product.price + bundleCompanion.price)}
                </span>
                <span className="text-[10px] font-semibold text-brand-cocoa">
                  (Save ₹{(product.price + bundleCompanion.price) - (bundleCombinedPrice ?? 0)})
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleAddBundle}
              className="shrink-0 bg-brand-cocoa hover:bg-ink text-ivory text-[10px] font-semibold uppercase tracking-wider px-3.5 py-2 transition-colors cursor-pointer"
            >
              Add Both
            </button>
          </div>
        </div>
      )}

      {/* Standalone companion add-ons list */}
      <div className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h3 className="text-xs uppercase tracking-widest-plus text-ink font-medium">
            Pairs Well With
          </h3>
          <span className="text-[10px] uppercase tracking-wider text-muted font-medium">
            Atelier Companions
          </span>
        </div>

        {filteredAddons.map((addon) => {
          const isAdded = !!addedIds[addon.id];

          return (
            <div
              key={addon.id}
              className="group flex items-center justify-between gap-3.5 p-2.5 border border-line bg-surface/50 hover:border-brand-cocoa/40 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative size-12 shrink-0 overflow-hidden bg-surface border border-line">
                  <Image
                    src={addon.imageSrc}
                    alt={addon.name}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-ink truncate">{addon.name}</p>
                  <p className="text-[11px] text-muted line-clamp-1">{addon.description}</p>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-xs font-semibold text-ink">{formatPrice(addon.price)}</span>
                    {addon.compareAtPrice && (
                      <span className="text-[10px] text-muted line-through">
                        {formatPrice(addon.compareAtPrice)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleAdd(addon)}
                className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-widest font-medium transition-all cursor-pointer ${
                  isAdded
                    ? "bg-brand-cocoa text-ivory border border-brand-cocoa"
                    : "border border-line bg-surface text-ink hover:border-brand-cocoa hover:text-brand-cocoa"
                }`}
                aria-label={`Add ${addon.name} to bag`}
              >
                {isAdded ? (
                  <>
                    <Check size={12} strokeWidth={2} />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <Plus size={12} strokeWidth={2} />
                    <span>Add</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
