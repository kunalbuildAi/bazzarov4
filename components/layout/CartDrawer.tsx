"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Heart, Minus, Plus, X, Lock, ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/format";
import { getProduct } from "@/lib/data/products";
import { getClientProductImage } from "@/lib/clientImages";
import { cn } from "@/lib/cn";
import { savedCartQuote, formatCommercePrice } from "@/lib/commerceReview";
import { DeliveryProgress } from "@/components/commerce/CommerceReview";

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
    toggleWishlist,
    cartCount,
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
        if (document.activeElement === first || document.activeElement === d) {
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
  const count = mode === "cart" ? cartCount : wishlist.length;
  const quote = cart.every(item=>Boolean(getProduct(item.productSlug))) ? savedCartQuote(cart) : null;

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
        aria-modal={open ? true : undefined}
        aria-hidden={!open}
        inert={!open}
        aria-label={title}
        tabIndex={-1}
        className={cn(
          "fixed inset-y-0 right-0 z-[71] w-[min(100vw,440px)] bg-canvas border-l border-line flex flex-col min-h-0 outline-none transition-transform duration-500 ease-out-expo",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 border-b border-line shrink-0">
          <h2 className="font-serif text-xl">
            {title}
            {count > 0 && <span className="ml-2 text-ink/60">({count})</span>}
          </h2>
          <button
            aria-label="Close"
            onClick={onClose}
            className="size-11 grid place-items-center hover:text-error transition-colors"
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
            className="flex-1 min-h-0 flex flex-col"
          >
            {cart.length === 0 ? (
              <EmptyState
                message="Your bag is empty."
                action={{ label: "Shop all", href: "/shop/" }}
                onClose={onClose}
              />
            ) : (
              <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-4" data-lenis-prevent>
                {quote && <div className="mb-5"><DeliveryProgress subtotal={quote.subtotal} compact/></div>}
                <ul className="divide-y divide-line">
                  {cart.map((item) => (
                    <li key={item.key} className="flex gap-4 py-4 first:pt-0">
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
                          {getProduct(item.productSlug) ? (
                            <Link href={`/product/${item.productSlug}/`} onClick={onClose} className="text-sm text-ink hover:text-error transition-colors">
                              {item.name || "Product"}
                            </Link>
                          ) : <span className="text-sm text-ink">{item.name || "Saved item"}<span className="block text-xs text-muted mt-1">Review this item in your bag.</span></span>}
                          <button
                            aria-label={`Remove ${item.name || "item"} from bag`}
                            onClick={() => removeFromCart(item.key)}
                            className="size-11 -mr-2 shrink-0 grid place-items-center text-muted hover:text-error transition-colors"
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
                              disabled={item.qty<=1}
                              className="flex items-center justify-center size-11 hover:text-error disabled:opacity-40"
                            >
                              <Minus size={13} strokeWidth={1.5} />
                            </button>
                            <span className="w-6 text-center text-sm" aria-live="polite">
                              {item.qty}
                            </span>
                            <button
                              aria-label={`Increase quantity of ${item.name}`}
                              onClick={() => setQty(item.key, item.qty + 1)}
                              disabled={item.qty>=10}
                              className="flex items-center justify-center size-11 hover:text-error disabled:opacity-40"
                            >
                              <Plus size={13} strokeWidth={1.5} />
                            </button>
                          </div>
                          <span className="text-sm text-ink">
                            {item.currency==="INR" && Number.isFinite(item.price*item.qty) ? formatPrice(item.price*item.qty) : "Review price"}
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
            className="flex-1 min-h-0 flex flex-col"
          >
            {wishlistItems.length === 0 ? (
              <EmptyState
                message="No saved items yet."
                action={{ label: "Browse products", href: "/shop/" }}
                onClose={onClose}
              />
            ) : (
              <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-4" data-lenis-prevent>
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

        {/* Footer: show a saved-bag estimate, never suggest checkout is live. */}
        {mode === "cart" && cart.length > 0 && (
          <div className="border-t border-line bg-surface px-4 sm:px-6 py-4 shrink-0 space-y-3">
            {quote ? <dl className="text-sm space-y-1.5 tabular-nums">
              <div className="flex justify-between gap-2"><dt className="text-muted">Subtotal</dt><dd>{formatCommercePrice(quote.subtotal)}</dd></div>
              <div className="flex justify-between gap-2"><dt className="text-muted">Estimated delivery</dt><dd>{quote.shippingCost===0?"Free":formatCommercePrice(quote.shippingCost)}</dd></div>
              <div className="flex justify-between items-baseline gap-2 border-t border-line pt-2"><dt className="font-semibold">Estimated total</dt><dd className="text-lg font-semibold">{formatCommercePrice(quote.total)}</dd></div>
            </dl> : <p className="text-sm text-error">Review your saved items for an accurate total.</p>}
            <p className="text-xs text-muted">GST included. 7-day exchange or store credit, subject to policy.</p>
            <p className="flex gap-2 items-center text-xs text-muted"><Lock size={14} aria-hidden className="shrink-0"/>Checkout paused; your bag is saved.</p>
            <Link href="/cart/" onClick={onClose} className="flex min-h-12 w-full items-center justify-center gap-2 bg-ink text-white text-sm font-semibold px-4 py-3 hover:bg-brand-cocoa transition-colors">
              Review bag <ArrowRight size={16} aria-hidden/>
            </Link>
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
