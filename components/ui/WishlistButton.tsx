"use client";

import { Heart } from "lucide-react";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/cn";

export function WishlistButton({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const { isWishlisted, toggleWishlist } = useStore();
  const saved = isWishlisted(slug);

  return (
    <button
      type="button"
      aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={saved}
      title={saved ? "Remove from wishlist" : "Add to wishlist"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(slug);
      }}
      className={cn(
        "flex items-center justify-center rounded-full bg-cream/90 backdrop-blur-sm size-8 hover:bg-cream transition-colors",
        className
      )}
    >
      <Heart
        size={15}
        strokeWidth={1.5}
        className={saved ? "fill-red text-red" : "text-ink"}
      />
    </button>
  );
}
