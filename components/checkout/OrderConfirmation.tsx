"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Check, Package, Truck, RefreshCcw, Mail, ArrowRight, ShieldCheck } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { readOrder } from "@/lib/lastOrder";
import { Order } from "@/lib/data/orders";
import { products } from "@/lib/data/products";
import { ProductGrid } from "@/components/ui/ProductGrid";

export function OrderConfirmation({ orderId }: { orderId?: string }) {
  const [order, setOrder] = useState<Order | null>(null);
  useEffect(() => {
    const stored = readOrder();
    setOrder(orderId && stored?.serverConfirmed === true && stored.id === orderId ? stored : null);
  }, [orderId]);

  if (!order) {
    return (
      <div className="bg-surface rounded-brand p-12 text-center border border-line shadow-card max-w-md mx-auto my-12">
        <span className="foil-stamp text-xs">DISPATCH DIRECTORY</span>
        <h2 className="font-serif text-2xl text-ink mt-3">Order not verified</h2>
        <p className="text-sm text-ink/70 mt-3 font-sans">
          We could not verify an order confirmation on this device. If you recently placed an order, contact support before submitting another one.
        </p>
        <Link
          href="/account/orders/"
          className="mt-6 inline-block bg-espresso text-ivory text-xs uppercase tracking-widest-plus rounded-brand px-7 py-3 hover:bg-cocoa transition-colors"
        >
          View Client Suite Orders
        </Link>
      </div>
    );
  }

  const recommended = products
    .filter((p) => !order.items.some((i) => i.slug === p.slug))
    .slice(0, 4);

  return (
    <div className="space-y-16 md:space-y-20">
      {/* Hero Confirmation Card */}
      <section className="text-center max-w-2xl mx-auto" role="status" aria-live="polite">
        <div className="w-16 h-16 rounded-full bg-caramel/15 border border-caramel/30 text-cocoa mx-auto flex items-center justify-center mb-5">
          <Check size={28} strokeWidth={2} aria-hidden="true" />
        </div>
        <span className="foil-stamp text-xs">COMMISSION SEALED</span>
        <h1 className="font-serif text-3xl sm:text-5xl mt-3 text-ink">
          The Maison Welcomes You
        </h1>
        <p className="font-serif text-lg sm:text-xl text-ink/75 mt-3 max-w-lg mx-auto leading-relaxed">
          Your order has been received. Save the order reference below and contact support if you need help.
        </p>
      </section>

      {/* Order Details & Next Steps Grid */}
      <section className="grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-14 items-start">
        {/* Receipt Box */}
        <div className="bg-surface rounded-brand p-7 sm:p-9 border border-line shadow-card space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-line">
            <div>
              <span className="micro-label text-caramel">OFFICIAL DISPATCH REFERENCE</span>
              <h2 className="font-serif text-2xl text-ink mt-1">{order.id}</h2>
            </div>
            <span className="text-xs font-sans tabular-nums text-cocoa">
              {new Date(order.placedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>

          <ul className="divide-y divide-line/60 font-sans">
            {order.items.map((item) => (
              <li key={item.slug} className="flex justify-between items-center py-4 text-sm">
                <div>
                  <span className="font-medium text-ink">{item.name}</span>
                  {item.color && (
                    <span className="text-cocoa text-xs"> · {item.color}</span>
                  )}
                  <span className="text-ink/60 text-xs ml-2">× {item.qty}</span>
                </div>
                <span className="font-sans tabular-nums text-xs text-ink/80">
                  {formatPrice(item.price * item.qty, order.currency)}
                </span>
              </li>
            ))}
          </ul>

          <div className="border-t border-line pt-4 space-y-2 text-sm font-sans">
            {order.discount && order.discount > 0 ? (
              <div className="flex justify-between items-baseline text-success font-medium">
                <span className="flex items-center gap-1.5">
                  <Check size={13} />
                  <span>Online Concession (5% Applied)</span>
                </span>
                <span className="font-sans tabular-nums">-{formatPrice(order.discount, order.currency)}</span>
              </div>
            ) : null}

            <div className="flex justify-between items-baseline text-xs text-ink/65">
              <span>Settlement Channel</span>
              <span className="font-sans text-ink">
                {order.paymentMethod === "online" ? "Prepaid Online (Secured)" : "Cash on Delivery"}
              </span>
            </div>

            <div className="flex justify-between items-baseline pt-3 border-t border-line/60">
              <span className="micro-label text-cocoa">Total Registered</span>
              <span className="font-serif text-2xl text-ink font-semibold">
                {formatPrice(order.total, order.currency)}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-line/60 flex items-center gap-2 text-xs text-cocoa">
            <ShieldCheck size={15} className="text-caramel shrink-0" />
            <span>Includes serialized Certificate of Authenticity and microfiber keepsake pouch.</span>
          </div>
        </div>

        {/* What Happens Next Card */}
        <aside className="bg-surface rounded-brand p-7 sm:p-9 border border-line shadow-card space-y-6">
          <span className="micro-label text-caramel">DISPATCH PROTOCOL</span>
          <h3 className="font-serif text-xl text-ink">What Happens Next</h3>

          <div className="space-y-4">
            <NextStep icon={Package} title="Atelier Inspection" hint="Hand-inspected, ultrasonic cleaned, and sealed in our rigid keepsake box." />
            <NextStep icon={Truck} title="Insured Air Transit" hint={order.eta ?? "Delivered via insured express air within 2–4 business days."} />
            <NextStep icon={Mail} title="Waybill & Tracking" hint="Automated SMS and email dispatches as your package transitions hubs." />
            <NextStep icon={RefreshCcw} title="Complimentary Exchange" hint="14-day return window with doorstep insured collection." />
          </div>

          <div className="pt-4 border-t border-line">
            <Link
              href="/account/orders/"
              className="flex items-center justify-center gap-2 w-full bg-espresso text-ivory text-xs uppercase tracking-widest-plus rounded-brand px-8 py-4 hover:bg-cocoa transition-all duration-300 font-semibold"
            >
              <span>Inspect in Client Suite</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </aside>
      </section>

      {/* Recommended Pieces */}
      {recommended.length > 0 && (
        <section className="pt-10 border-t border-line">
          <div className="mb-8">
            <span className="micro-label text-caramel">MORE FROM THE MAISON</span>
            <h2 className="font-serif text-2xl sm:text-4xl text-ink mt-2">Pieces to Accompany Your Order</h2>
          </div>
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
    <div className="flex items-start gap-3.5">
      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-caramel/15 text-cocoa shrink-0">
        <Icon size={15} strokeWidth={1.5} aria-hidden={true} />
      </span>
      <div>
        <p className="text-sm font-semibold text-ink">{title}</p>
        <p className="text-xs text-ink/65 mt-0.5 leading-relaxed font-sans">{hint}</p>
      </div>
    </div>
  );
}
