"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Heart, Minus, Plus, X, Check } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/format";
import { getProduct } from "@/lib/data/products";
import { getClientProductImage } from "@/lib/clientImages";
import { cn } from "@/lib/cn";

export type DrawerMode = "cart" | "wishlist";

export function CartDrawer({
  open,
  mode,
  onClose,
  onModeChange,
}: {
  open: boolean;
  mode: DrawerMode;
  onClose: () => void;
  onModeChange: (mode: DrawerMode) => void;
}) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const {
    cart,
    wishlist,
    removeFromCart,
    setQty,
    clearCart,
    toggleWishlist,
    subtotal,
  } = useStore();

  // Keep onClose stable: Header passes an inline arrow, so depending on it
  // would tear down and re-run this effect (stealing focus) on every parent
  // render while the drawer is open.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  // Focus management + Escape (mirrors the header menu drawer).
  useEffect(() => {
    if (!open) return;
    const drawer = drawerRef.current;
    if (!drawer) return;
    const restore = document.activeElement as HTMLElement | null;
    const raf = requestAnimationFrame(() => drawer.focus());

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const d = drawerRef.current;
      if (!d) return;
      const focusable = Array.from(
        d.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
      ).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", handleKeyDown);
      restore?.focus();
    };
  }, [open]);

  // Lock page scroll while open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const title = mode === "cart" ? "Your Bag" : "Wishlist";
  const count = mode === "cart" ? cart.length : wishlist.length;

  const wishlistItems = wishlist
    .map((slug) => getProduct(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      {/* Scrim */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-[70] bg-ink/50 backdrop-blur-sm transition-opacity duration-500",
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={cn(
          "fixed inset-y-0 right-0 z-[71] w-[90vw] max-w-[420px] bg-canvas border-l border-line flex flex-col outline-none transition-transform duration-500 ease-out-expo",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between h-16 md:h-20 px-6 border-b border-line shrink-0">
          <h2 className="font-serif text-xl">
            {title}
            {count > 0 && <span className="ml-2 text-ink/60">({count})</span>}
          </h2>
          <button
            aria-label="Close"
            onClick={onClose}
            className="hover:text-red transition-colors"
          >
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>

        {/* Mode tabs */}
        <div role="tablist" aria-label="Cart and wishlist" className="flex border-b border-line shrink-0">
          {(["cart", "wishlist"] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              id={`drawer-tab-${m}`}
              aria-selected={mode === m}
              aria-controls={`drawer-panel-${m}`}
              tabIndex={mode === m ? 0 : -1}
              onClick={() => {
                onModeChange(m);
              }}
              className={cn(
                "flex-1 py-3 text-[11px] uppercase tracking-widest-plus border-b-2 transition-colors",
                mode === m
                  ? "border-ink text-ink"
                  : "border-transparent text-ink/60 hover:text-ink"
              )}
            >
              {m === "cart" ? "Bag" : "Wishlist"}
            </button>
          ))}
        </div>

        {mode === "cart" ? (
          <div
            role="tabpanel"
            id="drawer-panel-cart"
            aria-labelledby="drawer-tab-cart"
            className="flex-1 flex flex-col"
          >
            {cart.length === 0 ? (
              <EmptyState
                message="Your bag is empty."
                action={{ label: "Shop all", href: "/shop/" }}
                onClose={onClose}
              />
            ) : (
              <div className="flex-1 overflow-y-auto px-6 py-6" data-lenis-prevent>
                <ul className="space-y-6">
                  {cart.map((item) => (
                    <li key={item.key} className="flex gap-4">
                      <div className="w-16 h-20 bg-sand rounded-brand shrink-0 relative overflow-hidden">
                        {getClientProductImage(item.productSlug) ? (
                          <Image
                            src={getClientProductImage(item.productSlug)!}
                            alt=""
                            fill
                            sizes="64px"
                            unoptimized
                            className="object-contain bg-white"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center text-micro uppercase tracking-widest text-ink/50 text-center px-1">
                            {(item.name || item.productSlug || "Item").split(" ").slice(0, 2).join(" ")}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/product/${item.productSlug}/`}
                            onClick={onClose}
                            className="text-sm text-ink hover:text-red transition-colors"
                          >
                            {item.name || "Product"}
                          </Link>
                          <button
                            aria-label={`Remove ${item.name || "item"} from bag`}
                            onClick={() => removeFromCart(item.key)}
                            className="text-ink/40 hover:text-red transition-colors"
                          >
                            <X size={16} strokeWidth={1.5} />
                          </button>
                        </div>
                        {(item.color || item.size) && (
                          <p className="text-[11px] uppercase tracking-widest text-ink/60 mt-1">
                            {[item.color, item.size].filter(Boolean).join(" · ")}
                          </p>
                        )}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-ink/20 rounded-brand">
                            <button
                              aria-label={`Decrease quantity of ${item.name}`}
                              onClick={() => setQty(item.key, item.qty - 1)}
                              className="flex items-center justify-center size-7 hover:text-red"
                            >
                              <Minus size={13} strokeWidth={1.5} />
                            </button>
                            <span className="w-6 text-center text-sm" aria-live="polite">
                              {item.qty}
                            </span>
                            <button
                              aria-label={`Increase quantity of ${item.name}`}
                              onClick={() => setQty(item.key, item.qty + 1)}
                              className="flex items-center justify-center size-7 hover:text-red"
                            >
                              <Plus size={13} strokeWidth={1.5} />
                            </button>
                          </div>
                          <span className="text-sm text-ink">
                            {formatPrice(item.price * item.qty, item.currency)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <div
            role="tabpanel"
            id="drawer-panel-wishlist"
            aria-labelledby="drawer-tab-wishlist"
            className="flex-1 flex flex-col"
          >
            {wishlistItems.length === 0 ? (
              <EmptyState
                message="No saved items yet."
                action={{ label: "Browse products", href: "/shop/" }}
                onClose={onClose}
              />
            ) : (
              <div className="flex-1 overflow-y-auto px-6 py-6" data-lenis-prevent>
                <ul className="space-y-5">
                  {wishlistItems.map((product) => (
                    <li key={product.slug} className="flex items-center gap-4">
                      <Link
                        href={`/product/${product.slug}/`}
                        onClick={onClose}
                        className="text-sm text-ink hover:text-red transition-colors flex-1"
                      >
                        {product.name}
                        <span className="block text-ink/60 mt-0.5">
                          {formatPrice(product.price, product.currency)}
                        </span>
                      </Link>
                      <button
                        aria-label={`Remove ${product.name} from wishlist`}
                        onClick={() => toggleWishlist(product.slug)}
                        className="text-red transition-colors"
                      >
                        <Heart size={16} strokeWidth={1.5} className="fill-red" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        {mode === "cart" && cart.length > 0 && (
          <div className="border-t border-line px-6 py-5 shrink-0">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] uppercase tracking-widest text-ink/60">
                Subtotal
              </span>
              <span className="font-serif text-lg">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="text-[11px] text-ink/60 mb-3">
              Prices include GST. Delivery estimate shown in your bag review.
            </p>

            {/* 5% Online Discount Promo Badge */}
            <div className="flex items-center gap-2 p-2.5 rounded-brand bg-success/10 border border-success/20 mb-3.5 text-success text-xs font-medium">
              <Check size={14} className="shrink-0 text-success" />
              <span className="leading-tight">
                Checkout temporarily unavailable. Your bag is saved.
              </span>
            </div>

            <Link
              href="/checkout/"
              onClick={onClose}
              className="block w-full text-center bg-brand-cocoa text-white text-xs uppercase tracking-widest rounded-brand px-8 py-3.5 hover:bg-ink active:scale-[0.99] transition-all font-semibold cursor-pointer"
            >
              Review bag total →
            </Link>
            <button
              onClick={clearCart}
              className="w-full text-[11px] uppercase tracking-widest text-ink/50 hover:text-brand-cocoa mt-2.5 transition-colors cursor-pointer"
            >
              Clear bag
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function EmptyState({
  message,
  action,
  onClose,
}: {
  message: string;
  action: { label: string; href: string };
  onClose: () => void;
}) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
      <p className="text-sm text-ink/60">{message}</p>
      <Link
        href={action.href}
        onClick={onClose}
        className="mt-4 border border-ink text-[11px] uppercase tracking-widest-plus px-6 py-3 rounded-brand hover:bg-ink hover:text-ivory transition-colors"
      >
        {action.label}
      </Link>
    </div>
  );
}
