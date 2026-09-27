"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Package, Truck, RefreshCcw, Mail, ArrowRight } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { readOrder } from "@/lib/lastOrder";
import { Order } from "@/lib/data/orders";
import { products } from "@/lib/data/products";
import { ProductGrid } from "@/components/ui/ProductGrid";

export function OrderConfirmation({ orderId }: { orderId?: string }) {
  // readOrder() guards typeof window, so this is safe on the server (SSR
  // renders the empty state) and lazy-inits from localStorage on the client.
  // orderId is stable per mount, so no effect is needed.
  const [order] = useState<Order | null>(() => {
    const stored = readOrder();
    return stored && (!orderId || stored.id === orderId) ? stored : null;
  });

  if (!order) {
    return (
      <div className="py-16 text-center">
        <p className="text-sm text-ink/60">
          We couldn&apos;t find that order.{" "}
          <Link href="/account/orders/" className="underline hover:text-red">
            View your orders
          </Link>
          .
        </p>
      </div>
    );
  }

  const recommended = products
    .filter((p) => !order.items.some((i) => i.slug === p.slug))
    .slice(0, 4);

  return (
    <div className="space-y-16 md:space-y-20">
      <section className="text-center max-w-[640px] mx-auto" role="status" aria-live="polite">
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-ink text-cream mb-5">
          <Check size={22} strokeWidth={2} aria-hidden="true" />
        </span>
        <span className="text-[11px] uppercase tracking-widest-plus text-red">
          Order confirmed
        </span>
        <h1 className="font-display text-3xl md:text-5xl mt-3">Thank you</h1>
        <p className="text-sm text-ink/70 mt-4">
          Your order is in. We&apos;ve sent a confirmation email and you&apos;ll
          receive tracking details once it ships.
        </p>
      </section>

      <section className="grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-start">
        <div>
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="font-display text-xl">Order {order.id}</h2>
            <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
              Placed{" "}
              {new Date(order.placedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>

          <ul className="divide-y divide-ink/10 border-t border-ink/10">
            {order.items.map((item) => (
              <li
                key={item.slug}
                className="flex justify-between py-4 text-sm"
              >
                <span>
                  <span className="text-ink">{item.name}</span>
                  {item.color && (
                    <span className="text-ink/60"> · {item.color}</span>
                  )}
                  <span className="text-ink/60"> × {item.qty}</span>
                </span>
                <span className="text-ink/80">
                  {formatPrice(item.price * item.qty, order.currency)}
                </span>
              </li>
            ))}
          </ul>

          <div className="border-t border-ink/15 mt-2 pt-3 space-y-1.5">
            {order.discount && order.discount > 0 ? (
              <div className="flex justify-between items-baseline text-sm text-red font-medium">
                <span>Online Payment Discount (5% OFF)</span>
                <span>-{formatPrice(order.discount, order.currency)}</span>
              </div>
            ) : null}
            <div className="flex justify-between items-baseline text-xs text-ink/60">
              <span>Payment Method</span>
              <span className="font-semibold text-ink">
                {order.paymentMethod === "online" ? "Online Payment (5% OFF Applied)" : "Cash on Delivery"}
              </span>
            </div>
            <div className="flex justify-between items-baseline pt-2 border-t border-ink/10">
              <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
                Total Paid
              </span>
              <span className="font-display text-xl">
                {formatPrice(order.total, order.currency)}
              </span>
            </div>
          </div>
        </div>

        <aside className="border border-ink/15 rounded-brand p-6 space-y-5">
          <h3 className="font-display text-lg">What happens next</h3>
          <NextStep icon={Package} title="Processing" hint="We'll pack your order within 1 business day." />
          <NextStep icon={Truck} title="Shipping" hint={order.eta ?? "Arriving within 5–7 business days."} />
          <NextStep icon={Mail} title="Confirmation" hint="Receipt and tracking sent to your email." />
          <NextStep icon={RefreshCcw} title="Returns" hint="Free returns within 30 days of delivery." />
          <Link
            href="/account/orders/"
            className="flex items-center justify-center gap-2 w-full bg-ink text-cream text-[11px] uppercase tracking-widest-plus rounded-brand px-8 py-3.5 hover:bg-red transition-colors"
          >
            View all orders
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </aside>
      </section>

      {recommended.length > 0 && (
        <section>
          <h2 className="font-display text-2xl md:text-3xl mb-8">You might also like</h2>
          <ProductGrid products={recommended} />
        </section>
      )}
    </div>
  );
}

function NextStep({
  icon: Icon,
  title,
  hint,
}: {
  icon: React.ComponentType<{
    size?: number;
    strokeWidth?: number;
    className?: string;
    "aria-hidden"?: boolean;
  }>;
  title: string;
  hint: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-cream-dark shrink-0">
        <Icon size={15} strokeWidth={1.5} aria-hidden={true} />
      </span>
      <div>
        <p className="text-sm text-ink">{title}</p>
        <p className="text-[12px] text-ink/60 mt-0.5">{hint}</p>
      </div>
    </div>
  );
}
