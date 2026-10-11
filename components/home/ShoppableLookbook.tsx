"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Check } from "lucide-react";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/cn";

export interface Hotspot {
  slug: string;
  /** Position in % from top-left of the image. */
  x: number;
  y: number;
  label?: string;
}

export function ShoppableLookbook({
  image,
  label,
  tone = "black",
  hotspots,
  className,
}: {
  image?: string;
  label: string;
  tone?: "cream" | "black";
  hotspots: Hotspot[];
  className?: string;
}) {
  const [pulseSlug, setPulseSlug] = useState<string | null>(null);
  const { addToCart, openCart } = useStore();

  function handleClick(slug: string) {
    addToCart({
      productSlug: slug,
      name: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      price: 600,
      currency: "INR",
      imageSrc: `/images/products/${slug}.jpg`,
      size: "One Size",
      color: "Standard",
    });

    setPulseSlug(slug);
    openCart();
    window.setTimeout(() => setPulseSlug(null), 1200);
  }

  return (
    <div className={cn("relative aspect-[4/5] md:aspect-[16/10]", className)}>
      {image ? (
        <Image
          src={image}
          alt={label}
          fill
          sizes="(max-width: 768px) 100vw, 80vw"
          className="object-cover"
        />
      ) : (
        <PlaceholderImage label={label} tone={tone} aspect="landscape" rounded={false} />
      )}

      {hotspots.map((h) => {
        const isPulsing = pulseSlug === h.slug;
        return (
          <button
            key={h.slug}
            type="button"
            onClick={() => handleClick(h.slug)}
            aria-label={`Add ${h.label ?? h.slug} to bag`}
            className={cn(
              "absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center",
              "size-9 rounded-full bg-cream/95 text-ink hover:bg-cream transition-colors",
              "border border-ink/15 shadow-sm",
              isPulsing && "ring-2 ring-red ring-offset-2 ring-offset-cream"
            )}
            style={{ left: `${h.x}%`, top: `${h.y}%` }}
          >
            {isPulsing ? (
              <Check size={16} strokeWidth={2} className="text-red" />
            ) : (
              <Plus size={16} strokeWidth={2} />
            )}
          </button>
        );
      })}
    </div>
  );
}
