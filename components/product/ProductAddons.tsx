"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Check } from "lucide-react";
import { useStore } from "@/lib/store";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";

interface AddonItem {
  id: string;
  name: string;
  price: number;
  description: string;
  imageSrc: string;
  productSlug: string;
}

const COMPANION_ADDONS: AddonItem[] = [
  {
    id: "addon-pouch",
    name: "Canvas Organizer Coin & Key Pouch",
    price: 249,
    description: "Keeps keys, cards, and small daily essentials contained inside your tote.",
    imageSrc: "/images/products/classic-canvas-mockup-tote.jpg",
    productSlug: "classic-canvas-mockup-tote",
  },
  {
    id: "addon-cleaner",
    name: "Studio Canvas Care & Spot Cleaner",
    price: 199,
    description: "Gentle non-toxic cleaner formulated for screenprinted cotton canvas.",
    imageSrc: "/images/products/artists-canvas-mockup-tote.jpg",
    productSlug: "artists-canvas-mockup-tote",
  },
  {
    id: "addon-strap",
    name: "Extra Cotton Webbing Strap Extender",
    price: 299,
    description: "Wide natural cotton webbing with antique finish brass clasps.",
    imageSrc: "/images/products/rustic-bloom-tote.jpg",
    productSlug: "rustic-bloom-tote",
  },
];

export function ProductAddons({ product }: { product: Product }) {
  const { addToCart, openCart } = useStore();
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  function handleAdd(item: AddonItem) {
    addToCart({
      productSlug: item.productSlug,
      name: item.name,
      price: item.price,
      currency: "INR",
      imageSrc: item.imageSrc,
      size: "One Size",
      color: "Natural",
    });


    setAddedIds((prev) => ({ ...prev, [item.id]: true }));
    openCart();

    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [item.id]: false }));
    }, 2500);
  }

  // Filter out the current product if it happens to be one of the addons
  const filteredAddons = COMPANION_ADDONS.filter(
    (addon) => addon.productSlug !== product.slug
  ).slice(0, 2);

  return (
    <div className="my-6 border-t border-ink/15 pt-6">
      <div className="flex items-baseline justify-between mb-4">
        <h3 className="text-xs uppercase tracking-widest-plus text-ink font-medium">
          Pairs Well With
        </h3>
        <span className="text-[10px] uppercase tracking-wider text-ink/50">
          Studio Accessories
        </span>
      </div>

      <div className="space-y-3">
        {filteredAddons.map((addon) => {
          const isAdded = !!addedIds[addon.id];

          return (
            <div
              key={addon.id}
              className="group flex items-center justify-between gap-3.5 p-2.5 border border-ink/15 bg-cream/30 hover:border-ink/40 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative size-12 shrink-0 overflow-hidden bg-ink/10 border border-ink/10">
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
                  <p className="text-[11px] text-ink/60 line-clamp-1">{addon.description}</p>
                  <p className="text-xs font-semibold text-ink mt-0.5">{formatPrice(addon.price)}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleAdd(addon)}
                className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-widest font-medium transition-all ${
                  isAdded
                    ? "bg-ink text-cream border border-ink"
                    : "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-cream"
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
