"use client";

import { useState } from "react";
import Link from "next/link";
import { Product } from "@/lib/types";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { useStore } from "@/lib/store";
import { Copy, Share2, Check } from "lucide-react";

export function WishlistGrid({ products }: { products: Product[] }) {
  const { wishlist, toggleWishlist } = useStore();
  const [shareState, setShareState] = useState<"idle" | "copied">("idle");

  if (wishlist.length === 0) {
    return (
      <div className="text-center py-16" role="status" aria-live="polite">
        <p className="text-sm text-ink/60">No saved items yet.</p>
        <Link
          href="/shop/"
          className="inline-block mt-6 bg-ink text-cream text-[11px] uppercase tracking-widest-plus rounded-brand px-8 py-3 hover:bg-red transition-colors"
        >
          Browse all totes
        </Link>
      </div>
    );
  }

  const items = wishlist
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));

  async function shareList() {
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: "My BAZZARO wishlist", url });
        return;
      } catch {
        /* user cancelled or share failed — fall through */
      }
    }
    await navigator.clipboard.writeText(url);
    setShareState("copied");
    window.setTimeout(() => setShareState("idle"), 1800);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <p className="text-sm text-ink/70">
          {items.length} saved item{items.length === 1 ? "" : "s"}
        </p>
        <button
          type="button"
          onClick={shareList}
          className="flex items-center gap-2 text-[11px] uppercase tracking-widest-plus text-ink/60 hover:text-red transition-colors"
        >
          {shareState === "copied" ? (
            <>
              <Check size={14} strokeWidth={2} aria-hidden="true" />
              Link copied
            </>
          ) : typeof navigator !== "undefined" && typeof navigator.share === "function" ? (
            <>
              <Share2 size={14} strokeWidth={1.5} aria-hidden="true" />
              Share
            </>
          ) : (
            <>
              <Copy size={14} strokeWidth={1.5} aria-hidden="true" />
              Copy link
            </>
          )}
        </button>
      </div>

      <ProductGrid products={items} />

      <div className="flex justify-end mt-10">
        <button
          type="button"
          onClick={() => {
            for (const slug of [...wishlist]) toggleWishlist(slug);
          }}
          className="text-[11px] uppercase tracking-widest-plus text-ink/60 hover:text-red transition-colors"
        >
          Clear all
        </button>
      </div>
    </div>
  );
}
