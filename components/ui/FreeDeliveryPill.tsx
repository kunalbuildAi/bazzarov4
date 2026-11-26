"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/format";

/** Free-delivery threshold in INR, as stated on the Shipping page. */
const FREE_DELIVERY_AT = 999;

/**
 * Floating progress pill driven by the real cart subtotal:
 * how far the shopper is from free delivery, and nothing else.
 */
export function FreeDeliveryPill() {
  const { subtotal, openCart } = useStore();
  const [onProductPage, setOnProductPage] = useState(false);

  useEffect(() => {
    setOnProductPage(window.location.pathname.startsWith("/product/"));
  }, []);

  const remaining = Math.max(0, FREE_DELIVERY_AT - subtotal);
  const progress = Math.min(1, subtotal / FREE_DELIVERY_AT);

  let message: React.ReactNode;
  if (subtotal <= 0) {
    message = <>Free delivery on orders above <strong>{formatPrice(FREE_DELIVERY_AT)}</strong></>;
  } else if (remaining > 0) {
    message = <>Add <strong>{formatPrice(remaining)}</strong> more for free delivery</>;
  } else {
    message = <strong>You&rsquo;ve unlocked free delivery</strong>;
  }

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 z-30 flex justify-center px-4 ${
        onProductPage ? "bottom-[76px] md:bottom-5" : "bottom-4 md:bottom-5"
      }`}
    >
      <button
        type="button"
        onClick={openCart}
        aria-live="polite"
        className="pointer-events-auto overflow-hidden rounded-full bg-brand font-sans text-white shadow-[0_6px_20px_rgba(80,40,10,0.28)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink cursor-pointer"
      >
        <span className="block px-5 pb-1.5 pt-2 text-xs sm:text-[13px]">{message}</span>
        <span aria-hidden="true" className="block h-1 bg-white/25">
          <span
            className="block h-full bg-white transition-[width] duration-500"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </span>
      </button>
    </div>
  );
}
