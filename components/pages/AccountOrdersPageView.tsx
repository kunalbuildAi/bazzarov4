"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/format";
import { ShieldCheck, Package, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { AccountLayoutView } from "@/components/layout/AccountLayoutView";
import { OtpLoginView } from "@/components/auth/OtpLoginView";
import { useAuth } from "@/lib/auth";
import { fetchWordPressOrders } from "@/lib/wordpress";
import type { Order } from "@/lib/data/orders";

export function AccountOrdersPageView() {
  const { isLoggedIn, identityKey } = useAuth();
  const [orderResult, setOrderResult] = useState<{identityKey:string,list:Order[] | null} | null>(null);
  const remoteOrders = orderResult?.identityKey === identityKey ? orderResult?.list ?? null : null;

  useEffect(() => {
    setOrderResult(null);
    if (!isLoggedIn || !identityKey) return;
    let active = true;
    fetchWordPressOrders(identityKey).then((list) => {
      if (active) {
        setOrderResult({identityKey,list});
      }
    });
    return () => {
      active = false;
    };
  }, [isLoggedIn, identityKey]);

  if (!isLoggedIn) {
    return (
      <AccountLayoutView currentPath="/account/orders/">
        <div className="py-6 sm:py-10">
          <OtpLoginView />
        </div>
      </AccountLayoutView>
    );
  }

  const orders = [...(remoteOrders ?? [])].sort(
    (a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime()
  );

  return (
    <AccountLayoutView currentPath="/account/orders/">
      <div className="space-y-6 max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-line">
          <div>
            <span className="text-micro font-semibold uppercase tracking-wider text-brand-cocoa block font-sans">
              DISPATCH ARCHIVE
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-ink mt-1">My Orders &amp; Dispatches</h2>
          </div>
          <span className="text-xs text-muted font-sans tabular-nums px-3 py-1 rounded-brand bg-sand/30 border border-line">
            {remoteOrders === null ? "Order history unavailable" : `${orders.length} ${orders.length === 1 ? "order" : "orders"}`}
          </span>
        </div>

        {remoteOrders === null ? (
          <p className="text-sm text-muted">We could not verify your order history. If you need help tracking an order, contact <a className="underline" href="mailto:concierge@bazzaro.in">customer support</a> with your order reference.</p>
        ) : orders.length === 0 ? (
          <div className="bg-surface rounded-brand p-10 sm:p-14 text-center border border-line">
            <div className="w-14 h-14 rounded-full bg-sand/40 border border-line flex items-center justify-center text-brand-cocoa mx-auto mb-4">
              <Package size={24} />
            </div>
            <h3 className="font-serif text-2xl text-ink">No Dispatches Recorded</h3>
            <p className="text-xs sm:text-sm text-muted mt-2 max-w-md mx-auto font-sans leading-relaxed">
              Your personal 316L stainless steel jewellery and canvas carry commissions will be catalogued here with live express courier tracking.
            </p>
            <Link
              href="/shop/"
              className="mt-6 inline-flex items-center gap-2 bg-ink hover:bg-brand-cocoa text-surface text-xs uppercase tracking-wider rounded-brand px-8 py-3.5 transition-colors font-sans font-medium"
            >
              <span>Explore Atelier Collection</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const statusStep =
                order.status === "delivered" ? 4 : order.status === "shipped" ? 3 : 2;

              return (
                <div
                  key={order.id}
                  className="bg-surface rounded-brand p-6 sm:p-7 border border-line space-y-6"
                >
                  {/* Order Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-line/70">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-sans tabular-nums text-sm sm:text-base font-semibold text-ink">
                          {order.id}
                        </span>
                        <span
                          className={cn(
                            "text-micro uppercase font-sans tracking-wider px-2.5 py-0.5 rounded-brand border font-semibold",
                            order.status === "delivered" && "bg-success/10 text-success border-success/30",
                            order.status === "shipped" && "bg-brand-caramel/15 text-brand-cocoa border-brand-caramel/30",
                            order.status === "processing" && "bg-sand/40 text-ink border-line"
                          )}
                        >
                          {order.status === "delivered"
                            ? "Delivered"
                            : order.status === "shipped"
                            ? "In Express Transit"
                            : "Atelier Assembly"}
                        </span>
                      </div>
                      <p className="text-xs text-muted mt-1 font-sans">
                        Commissioned on{" "}
                        {new Date(order.placedAt).toLocaleDateString("en-IN", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-micro font-semibold uppercase tracking-wider text-muted block font-sans">
                        TOTAL DISPATCH
                      </span>
                      <p className="font-serif text-xl sm:text-2xl text-ink font-normal mt-0.5">
                        {formatPrice(order.total, order.currency)}
                      </p>
                    </div>
                  </div>

                  {/* Dispatch Visual Milestone Bar */}
                  <div className="bg-canvas/60 rounded-brand p-4 border border-line/60">
                    <span className="text-micro font-semibold uppercase tracking-wider text-muted block mb-3 font-sans">
                      DISPATCH MILESTONE
                    </span>
                    <div className="grid grid-cols-4 gap-2 text-center text-xs font-sans">
                      <div className="space-y-1">
                        <div
                          className={cn(
                            "h-1 rounded-full",
                            statusStep >= 1 ? "bg-brand-cocoa" : "bg-line"
                          )}
                        />
                        <span className="text-micro text-ink font-medium block">Confirmed</span>
                      </div>
                      <div className="space-y-1">
                        <div
                          className={cn(
                            "h-1 rounded-full",
                            statusStep >= 2 ? "bg-brand-cocoa" : "bg-line"
                          )}
                        />
                        <span className="text-micro text-ink font-medium block">Audited</span>
                      </div>
                      <div className="space-y-1">
                        <div
                          className={cn(
                            "h-1 rounded-full",
                            statusStep >= 3 ? "bg-brand-cocoa" : "bg-line"
                          )}
                        />
                        <span className="text-micro text-ink font-medium block">Air Express</span>
                      </div>
                      <div className="space-y-1">
                        <div
                          className={cn(
                            "h-1 rounded-full",
                            statusStep >= 4 ? "bg-success" : "bg-line"
                          )}
                        />
                        <span
                          className={cn(
                            "text-micro font-medium block",
                            statusStep >= 4 ? "text-success" : "text-muted"
                          )}
                        >
                          Delivered
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Line Items */}
                  <div className="space-y-3 font-sans">
                    <span className="text-micro font-semibold uppercase tracking-wider text-muted block">
                      COMMISSIONED PIECES ({order.items.reduce((s, i) => s + i.qty, 0)})
                    </span>
                    <ul className="divide-y divide-line/60">
                      {order.items.map((item, idx) => (
                        <li key={`${item.slug}-${idx}`} className="py-3 flex justify-between items-center text-xs sm:text-sm">
                          <div>
                            <span className="font-semibold text-ink">{item.name}</span>
                            <div className="text-muted text-xs flex items-center gap-2 mt-0.5">
                              {item.color && <span>Finish: {item.color}</span>}
                              {item.size && <span>· Size: {item.size}</span>}
                              <span>· Qty: {item.qty}</span>
                            </div>
                          </div>
                          <span className="font-sans tabular-nums text-xs sm:text-sm font-semibold text-ink">
                            {formatPrice(item.price * item.qty, item.currency)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Footer Meta */}
                  <div className="pt-4 border-t border-line/70 flex flex-wrap items-center justify-between gap-3 text-xs text-muted font-sans">
                    <span className="flex items-center gap-1.5 text-brand-cocoa">
                      <ShieldCheck size={14} className="text-brand-caramel" />
                      Insured Blue Dart Air Express Transit
                    </span>
                    <Link
                      href="/contact/"
                      className="text-xs uppercase tracking-wider text-brand-cocoa hover:text-ink underline font-medium"
                    >
                      Concierge Inquiry / Invoice
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AccountLayoutView>
  );
}
