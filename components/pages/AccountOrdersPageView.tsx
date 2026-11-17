"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { ShieldCheck, Package } from "lucide-react";
import { cn } from "@/lib/cn";
import { AccountLayoutView } from "@/components/layout/AccountLayoutView";
import { OtpLoginView } from "@/components/auth/OtpLoginView";
import { useAuth } from "@/lib/auth";

export function AccountOrdersPageView() {
  const { user, isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return (
      <AccountLayoutView currentPath="/account/orders/">
        <div className="py-6 sm:py-10">
          <OtpLoginView />
        </div>
      </AccountLayoutView>
    );
  }

  const orders = user?.orders ?? [];

  return (
    <AccountLayoutView currentPath="/account/orders/">
      <div className="space-y-6 max-w-3xl">
        <div className="flex items-center justify-between pb-4 border-b border-line">
          <div>
            <span className="foil-stamp text-xs uppercase tracking-widest">ORDER HISTORY</span>
            <h2 className="font-serif text-2xl text-ink mt-1">My Orders &amp; Dispatches</h2>
          </div>
          <span className="text-xs text-cocoa font-sans tabular-nums">
            {orders.length} {orders.length === 1 ? "Order" : "Orders"}
          </span>
        </div>

        {orders.length === 0 ? (
          <div className="bg-surface rounded-2xl p-12 text-center border border-line shadow-card">
            <div className="w-12 h-12 rounded-full bg-caramel/10 border border-caramel/25 flex items-center justify-center text-cocoa mx-auto mb-4">
              <Package size={22} />
            </div>
            <h3 className="font-serif text-xl text-ink">No Dispatches Yet</h3>
            <p className="text-sm text-ink/65 mt-2 max-w-md mx-auto">
              Your personal jewellery and canvas commissions will be tracked here with live air express updates.
            </p>
            <Link
              href="/shop/"
              className="mt-6 inline-block bg-[#2B211B] hover:bg-brand-cocoa text-[#FAF6F0] text-xs uppercase tracking-widest-plus rounded-full px-8 py-3.5 transition-colors font-sans shadow-xs"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-surface rounded-2xl p-6 sm:p-7 border border-line shadow-card space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-line/60">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-sans tabular-nums text-sm font-semibold text-ink">{order.id}</span>
                      <span
                        className={cn(
                          "text-micro uppercase font-sans tracking-wider px-2.5 py-0.5 rounded-full border",
                          order.status === "delivered" && "bg-emerald-50 text-emerald-800 border-emerald-200",
                          order.status === "shipped" && "bg-caramel/15 text-cocoa border-caramel/30",
                          order.status === "processing" && "bg-amber-50 text-amber-800 border-amber-200"
                        )}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-ink/60 mt-1 font-sans">
                      Commissioned on{" "}
                      {new Date(order.placedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="micro-label text-cocoa/70 text-micro">TOTAL DISPATCH</span>
                    <p className="font-serif text-lg text-ink font-medium">
                      {formatPrice(order.total, order.currency)}
                    </p>
                  </div>
                </div>

                <ul className="space-y-3 font-sans">
                  {order.items.map((item, idx) => (
                    <li key={`${item.slug}-${idx}`} className="flex justify-between items-center text-sm">
                      <div>
                        <span className="font-medium text-ink">{item.name}</span>
                        {item.color && (
                          <span className="text-ink/60 text-xs"> · {item.color}</span>
                        )}
                        {item.size && (
                          <span className="text-ink/60 text-xs"> · {item.size}</span>
                        )}
                        <span className="text-cocoa text-xs ml-2">Qty {item.qty}</span>
                      </div>
                      <span className="font-sans tabular-nums text-xs text-ink/80">
                        {formatPrice(item.price * item.qty, item.currency)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-line/60 flex flex-wrap items-center justify-between gap-3 text-xs text-ink/65">
                  <span className="flex items-center gap-1.5 text-cocoa">
                    <ShieldCheck size={14} className="text-caramel" />
                    Insured Blue Dart Air Express Transit
                  </span>
                  <Link
                    href="/contact/"
                    className="micro-label text-cocoa hover:text-espresso underline"
                  >
                    Request Duplicate Invoice
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AccountLayoutView>
  );
}
