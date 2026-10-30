"use client";

import { useState } from "react";
import Link from "next/link";
import { Product } from "@/lib/types";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { useStore } from "@/lib/store";
import { Copy, Share2, Check, Sparkles, Heart } from "lucide-react";

export function WishlistGrid({ products }: { products: Product[] }) {
  const { wishlist, toggleWishlist } = useStore();
  const [shareState, setShareState] = useState<"idle" | "copied">("idle");

  if (wishlist.length === 0) {
    return (
      <div
        className="bg-surface rounded-2xl p-12 sm:p-16 border border-line shadow-card text-center max-w-xl mx-auto my-8"
        role="status"
        aria-live="polite"
      >
        <div className="w-14 h-14 rounded-full bg-caramel/15 border border-caramel/25 text-cocoa mx-auto flex items-center justify-center mb-5">
          <Heart size={24} className="stroke-[1.5]" />
        </div>
        <span className="foil-stamp text-xs">ATELIER VAULT</span>
        <h2 className="serif-display text-2xl sm:text-3xl text-ink mt-3">Your Vault is Empty</h2>
        <p className="font-editorial-serif text-lg text-ink/75 mt-3 leading-relaxed">
          Curate your personal selection of fine anti-tarnish stainless steel talismans, sculptural cuffs, and archival canvas carry.
        </p>
        <div className="mt-8">
          <Link
            href="/shop/"
            className="inline-flex items-center gap-2 bg-espresso text-ivory text-xs uppercase tracking-widest-plus rounded-full px-8 py-3.5 hover:bg-cocoa transition-all duration-300 shadow-sm"
          >
            <Sparkles size={13} className="text-champagne" />
            <span>Explore the Collections</span>
          </Link>
        </div>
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
        await navigator.share({ title: "My BAZZARO Atelier Selection", url });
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
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-4 border-b border-line">
        <div className="flex items-center gap-3">
          <span className="micro-label text-cocoa">
            {items.length} SAVED CREATION{items.length === 1 ? "" : "S"}
          </span>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-caramel/15 text-cocoa font-mono">
            Vault Active
          </span>
        </div>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={shareList}
            className="inline-flex items-center gap-2 micro-label text-cocoa hover:text-espresso transition-colors cursor-pointer py-1.5 px-3 rounded-full border border-line bg-surface hover:border-caramel/40"
          >
            {shareState === "copied" ? (
              <>
                <Check size={13} strokeWidth={2} className="text-caramel" aria-hidden="true" />
                <span className="text-caramel">Link Copied</span>
              </>
            ) : typeof navigator !== "undefined" && typeof navigator.share === "function" ? (
              <>
                <Share2 size={13} strokeWidth={1.5} aria-hidden="true" />
                <span>Share Vault</span>
              </>
            ) : (
              <>
                <Copy size={13} strokeWidth={1.5} aria-hidden="true" />
                <span>Copy Link</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              for (const slug of [...wishlist]) toggleWishlist(slug);
            }}
            className="micro-label text-ink/50 hover:text-cocoa transition-colors cursor-pointer"
          >
            Clear All
          </button>
        </div>
      </div>

      <ProductGrid products={items} />
    </div>
  );
}
