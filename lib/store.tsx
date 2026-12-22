"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

import { trackCommerce } from "@/lib/analytics";

export interface CartItem {
  /** Unique key per variant: `<productSlug>:<size>:<color>`. */
  key: string;
  productSlug: string;
  name: string;
  price: number;
  currency: string;
  imageSrc?: string;
  size?: string;
  color?: string;
  qty: number;
}

interface StoreValue {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (item: Omit<CartItem, "key" | "qty">) => void;
  removeFromCart: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  isWishlisted: (slug: string) => boolean;
  cartCount: number;
  subtotal: number;
  /** Opens the cart drawer from anywhere in the app. */
  openCart: () => void;
  cartRequest: number;
}

const StoreContext = createContext<StoreValue | null>(null);

// localStorage-backed external stores (via useSyncExternalStore). Server and
// first client snapshot read the empty fallback, so there is no hydration
// mismatch; the stored value hydrates in on the client's first subscription.

function createPersistedStore<T>(key: string, fallback: T) {
  let cache: T = fallback;
  let isHydrated = false;
  const listeners = new Set<() => void>();

  function hydrate() {
    if (typeof window === "undefined" || isHydrated) return;
    isHydrated = true;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) {
        let parsed = JSON.parse(raw);
        if (key === "bazzaro-cart-v1" && Array.isArray(parsed)) {
          parsed = parsed
            .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object")
            .map((item) => ({
              ...item,
              productSlug: (item.productSlug as string) || "product",
              name: (item.name as string) || (item.productSlug as string) || "Item",
              price: typeof item.price === "number" ? item.price : 0,
              qty: typeof item.qty === "number" && item.qty > 0 ? item.qty : 1,
            }));
        }
        cache = parsed as T;
      }
    } catch {
      cache = fallback;
    }
    listeners.forEach((l) => l());
  }

  function getSnapshot(): T {
    return cache;
  }

  function subscribe(listener: () => void): () => void {
    listeners.add(listener);
    if (!isHydrated) {
      if (typeof queueMicrotask === "function") {
        queueMicrotask(hydrate);
      } else {
        setTimeout(hydrate, 0);
      }
    }
    return () => listeners.delete(listener);
  }

  function set(value: T) {
    cache = value;
    if (typeof window !== "undefined") {
      try {
        if (value instanceof Array && value.length === 0) {
          window.localStorage.removeItem(key);
        } else {
          window.localStorage.setItem(key, JSON.stringify(value));
        }
      } catch {
        /* storage full or unavailable — keep in-memory */
      }
    }
    listeners.forEach((l) => l());
  }

  return { getSnapshot, subscribe, set };
}

const cartStore = createPersistedStore<CartItem[]>("bazzaro-cart-v1", []);
const wishlistStore = createPersistedStore<string[]>("bazzaro-wishlist-v1", []);

// Non-persisted signal so any component (e.g. a "Buy Now" button on the
// product page) can open the cart drawer, which lives in the Header.
function createSignal() {
  let value = 0;
  const listeners = new Set<() => void>();
  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot() {
      return value;
    },
    emit() {
      value += 1;
      listeners.forEach((l) => l());
    },
  };
}
const cartDrawerRequest = createSignal();

const EMPTY_CART: CartItem[] = [];
const EMPTY_WISHLIST: string[] = [];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const cart = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    () => EMPTY_CART
  );
  const wishlist = useSyncExternalStore(
    wishlistStore.subscribe,
    wishlistStore.getSnapshot,
    () => EMPTY_WISHLIST
  );

  const addToCart = useCallback((item: Omit<CartItem, "key" | "qty">) => {
    const safeName = item.name || item.productSlug || "Item";
    const key = [item.productSlug, item.size ?? "", item.color ?? ""].join(":");
    cartStore.set(
      cartStore.getSnapshot().some((c) => c.key === key)
        ? cartStore
            .getSnapshot()
            .map((c) => (c.key === key ? { ...c, qty: c.qty + 1 } : c))
        : [...cartStore.getSnapshot(), { ...item, name: safeName, key, qty: 1 }]
    );
    trackCommerce("add_to_cart", [item]);
  }, []);

  const removeFromCart = useCallback((key: string) => {
    cartStore.set(cartStore.getSnapshot().filter((c) => c.key !== key));
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    // Clamp 1–99; removal is explicit via removeFromCart, so a rapid minus
    // click can never silently delete the line.
    const clamped = Math.max(1, Math.min(qty, 99));
    cartStore.set(
      cartStore.getSnapshot().map((c) => (c.key === key ? { ...c, qty: clamped } : c))
    );
  }, []);

  const clearCart = useCallback(() => cartStore.set([]), []);

  const toggleWishlist = useCallback((slug: string) => {
    wishlistStore.set(
      wishlistStore.getSnapshot().includes(slug)
        ? wishlistStore.getSnapshot().filter((s) => s !== slug)
        : [...wishlistStore.getSnapshot(), slug]
    );
  }, []);

  const isWishlisted = useCallback((slug: string) => wishlist.includes(slug), [wishlist]);

  const cartCount = useMemo(() => cart.reduce((n, c) => n + c.qty, 0), [cart]);
  const subtotal = useMemo(
    () => cart.reduce((n, c) => n + c.qty * c.price, 0),
    [cart]
  );

  const cartRequest = useSyncExternalStore(
    cartDrawerRequest.subscribe,
    cartDrawerRequest.getSnapshot,
    () => 0
  );
  const openCart = useCallback(() => cartDrawerRequest.emit(), []);

  const value = useMemo<StoreValue>(
    () => ({
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      setQty,
      clearCart,
      toggleWishlist,
      isWishlisted,
      cartCount,
      subtotal,
      openCart,
      cartRequest,
    }),
    [
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      setQty,
      clearCart,
      toggleWishlist,
      isWishlisted,
      cartCount,
      subtotal,
      openCart,
      cartRequest,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);

  const cart = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, () => EMPTY_CART);
  const wishlist = useSyncExternalStore(wishlistStore.subscribe, wishlistStore.getSnapshot, () => EMPTY_WISHLIST);
  const cartRequest = useSyncExternalStore(
    cartDrawerRequest.subscribe,
    cartDrawerRequest.getSnapshot,
    () => 0
  );

  const addToCart = useCallback((item: Omit<CartItem, "key" | "qty">) => {
    const key = `${item.productSlug}:${item.size ?? "std"}:${item.color ?? "def"}`;
    const current = cartStore.getSnapshot();
    const existingIndex = current.findIndex((c) => c.key === key);
    if (existingIndex >= 0) {
      const next = [...current];
      next[existingIndex] = {
        ...next[existingIndex],
        qty: next[existingIndex].qty + 1,
      };
      cartStore.set(next);
    } else {
      cartStore.set([...current, { ...item, key, qty: 1 }]);
    }
    cartDrawerRequest.emit();
  }, []);

  const removeFromCart = useCallback((key: string) => {
    cartStore.set(cartStore.getSnapshot().filter((c) => c.key !== key));
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    if (qty <= 0) {
      cartStore.set(cartStore.getSnapshot().filter((c) => c.key !== key));
    } else {
      cartStore.set(
        cartStore.getSnapshot().map((c) => (c.key === key ? { ...c, qty } : c))
      );
    }
  }, []);

  const clearCart = useCallback(() => cartStore.set([]), []);

  const toggleWishlist = useCallback((slug: string) => {
    wishlistStore.set(
      wishlistStore.getSnapshot().includes(slug)
        ? wishlistStore.getSnapshot().filter((s) => s !== slug)
        : [...wishlistStore.getSnapshot(), slug]
    );
  }, []);

  const isWishlisted = useCallback((slug: string) => wishlist.includes(slug), [wishlist]);
  const cartCount = useMemo(() => cart.reduce((n, c) => n + c.qty, 0), [cart]);
  const subtotal = useMemo(
    () => cart.reduce((n, c) => n + c.qty * c.price, 0),
    [cart]
  );
  const openCart = useCallback(() => cartDrawerRequest.emit(), []);

  if (ctx) return ctx;

  return {
    cart,
    wishlist,
    addToCart,
    removeFromCart,
    setQty,
    clearCart,
    toggleWishlist,
    isWishlisted,
    cartCount,
    subtotal,
    openCart,
    cartRequest,
  };
}
