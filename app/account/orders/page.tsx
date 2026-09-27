import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { mockOrders } from "@/lib/data/orders";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Orders" };

export default function OrdersPage() {
  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Account", href: "/account/" }, { label: "Orders" }]} />
      <h1 className="font-display text-3xl md:text-5xl mt-4 mb-10">Orders</h1>

      {mockOrders.length === 0 ? (
        <p className="text-sm text-ink/60">No orders yet.</p>
      ) : (
        <ul className="space-y-6">
          {mockOrders.map((order) => (
            <li
              key={order.id}
              className="border border-ink/15 rounded-brand p-6"
            >
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 pb-4 border-b border-ink/10">
                <span className="font-display text-lg">{order.id}</span>
                <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
                  Placed{" "}
                  {new Date(order.placedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
                <span
                  className={cn(
                    "text-[11px] uppercase tracking-widest-plus ml-auto px-2 py-0.5 rounded-brand border",
                    order.status === "delivered" && "border-ink/20 text-ink/70",
                    order.status === "shipped" && "border-ink text-ink",
                    order.status === "processing" && "border-red text-red"
                  )}
                >
                  {order.status}
                </span>
              </div>

              <ul className="py-4 space-y-2">
                {order.items.map((item) => (
                  <li key={item.slug} className="flex justify-between text-sm">
                    <span className="text-ink">
                      {item.name}
                      {item.color && (
                        <span className="text-ink/60"> · {item.color}</span>
                      )}
                      <span className="text-ink/60"> × {item.qty}</span>
                    </span>
                    <span className="text-ink/80">
                      {formatPrice(item.price * item.qty, item.currency)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 pt-4 border-t border-ink/10">
                <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
                  Total
                </span>
                <span className="font-display text-lg">
                  {formatPrice(order.total, order.currency)}
                </span>
                {order.trackingNumber && (
                  <Link
                    href="#"
                    className="ml-auto text-[11px] uppercase tracking-widest-plus text-ink/60 hover:text-red"
                  >
                    Track · {order.trackingNumber}
                  </Link>
                )}
                {order.eta && (
                  <span className="ml-auto text-[11px] uppercase tracking-widest-plus text-ink/60">
                    {order.eta}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}
