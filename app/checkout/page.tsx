"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/format";
import { saveOrder } from "@/lib/lastOrder";
import type { Order } from "@/lib/data/orders";

type Status = "form" | "submitting";

const SHIPPING = 149;
const TAX_RATE = 0.05;

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, subtotal, clearCart } = useStore();
  const [status, setStatus] = useState<Status>("form");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    email: "",
    name: "",
    address: "",
    city: "",
    postcode: "",
    country: "India",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + (cart.length > 0 && subtotal < 2999 ? SHIPPING : 0) + (cart.length > 0 ? tax : 0);

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setError("");
    setStatus("submitting");
    await new Promise((r) => setTimeout(r, 700));

    const orderId = `BAZ-2026-${String(Math.floor(Math.random() * 9000) + 1000)}`;
    const order: Order = {
      id: orderId,
      placedAt: new Date().toISOString(),
      status: "processing",
      total,
      currency: "INR",

      items: cart.map((item) => ({
        slug: item.productSlug,
        name: item.name,
        price: item.price,
        currency: item.currency,
        qty: item.qty,
        color: item.color,
        size: item.size,
      })),
      eta: "Arriving within 5–7 business days",
    };
    saveOrder(order);
    clearCart();
    router.push(`/checkout/success/?id=${orderId}`);
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-[640px] py-24 px-6 text-center">
        <span className="text-[11px] uppercase tracking-widest-plus text-red">
          Checkout
        </span>
        <h1 className="font-display text-3xl md:text-4xl mt-4">Your bag is empty</h1>
        <p className="text-sm text-ink/60 mt-3">
          Add a tote or two before heading to checkout.
        </p>
        <Link
          href="/shop/"
          className="inline-block mt-8 bg-ink text-cream text-[11px] uppercase tracking-widest-plus rounded-brand px-8 py-3.5 hover:bg-red transition-colors"
        >
          Shop all
        </Link>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <div className="mx-auto max-w-[1200px] py-10 md:py-16 px-4 md:px-8">
      <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-widest-plus text-ink/60">
        <Link href="/shop/" className="hover:text-ink">
          Shop
        </Link>
        <span className="mx-2 text-ink/30" aria-hidden="true">
          /
        </span>
        <span className="text-ink" aria-current="page">Checkout</span>
      </nav>

      <h1 className="font-display text-3xl md:text-5xl mt-4">Checkout</h1>

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16 mt-10">
        <form onSubmit={handleSubmit} className="space-y-10">
          <fieldset>
            <legend className="text-[11px] uppercase tracking-widest-plus text-ink/60 mb-4">
              Contact
            </legend>
            <div className="grid sm:grid-cols-2 gap-6">
              <label className="block sm:col-span-2">
                <span className="sr-only">Email</span>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="Email"
                  disabled={submitting}
                  className="w-full bg-transparent border-b border-ink/25 focus:border-ink py-2 text-sm focus:outline-none"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="sr-only">Full name</span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Full name"
                  disabled={submitting}
                  className="w-full bg-transparent border-b border-ink/25 focus:border-ink py-2 text-sm focus:outline-none"
                />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-[11px] uppercase tracking-widest-plus text-ink/60 mb-4">
              Shipping address
            </legend>
            <div className="grid sm:grid-cols-2 gap-6">
              <label className="block sm:col-span-2">
                <span className="sr-only">Address</span>
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) => update("address", e.target.value)}
                  placeholder="Street address"
                  disabled={submitting}
                  className="w-full bg-transparent border-b border-ink/25 focus:border-ink py-2 text-sm focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="sr-only">City</span>
                <input
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  placeholder="City"
                  disabled={submitting}
                  className="w-full bg-transparent border-b border-ink/25 focus:border-ink py-2 text-sm focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="sr-only">Postcode</span>
                <input
                  type="text"
                  required
                  value={form.postcode}
                  onChange={(e) => update("postcode", e.target.value)}
                  placeholder="Postcode"
                  disabled={submitting}
                  className="w-full bg-transparent border-b border-ink/25 focus:border-ink py-2 text-sm focus:outline-none"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="sr-only">Country</span>
                <select
                  required
                  value={form.country}
                  onChange={(e) => update("country", e.target.value)}
                  disabled={submitting}
                  className="w-full bg-transparent border-b border-ink/25 focus:border-ink py-2 text-sm focus:outline-none"
                >
                  <option>United States</option>
                  <option>Canada</option>
                  <option>United Kingdom</option>
                  <option>France</option>
                  <option>Germany</option>
                  <option>Australia</option>
                </select>
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-[11px] uppercase tracking-widest-plus text-ink/60 mb-4">
              Payment
            </legend>
            <p className="text-[11px] text-ink/60 mb-4">
              Secure 256-bit encrypted checkout. All payments processed safely.
            </p>
            <div className="grid sm:grid-cols-[1fr_120px_80px] gap-6">
              <label className="block sm:col-span-3">
                <span className="sr-only">Card number</span>
                <input
                  type="text"
                  required
                  inputMode="numeric"
                  pattern="[0-9 ]+"
                  minLength={12}
                  value={form.cardNumber}
                  onChange={(e) => update("cardNumber", e.target.value)}
                  placeholder="Card number"
                  disabled={submitting}
                  className="w-full bg-transparent border-b border-ink/25 focus:border-ink py-2 text-sm focus:outline-none"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="sr-only">Expiry</span>
                <input
                  type="text"
                  required
                  pattern="[0-9/]+"
                  value={form.expiry}
                  onChange={(e) => update("expiry", e.target.value)}
                  placeholder="MM / YY"
                  disabled={submitting}
                  className="w-full bg-transparent border-b border-ink/25 focus:border-ink py-2 text-sm focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="sr-only">CVC</span>
                <input
                  type="text"
                  required
                  inputMode="numeric"
                  pattern="[0-9]+"
                  minLength={3}
                  maxLength={4}
                  value={form.cvc}
                  onChange={(e) => update("cvc", e.target.value)}
                  placeholder="CVC"
                  disabled={submitting}
                  className="w-full bg-transparent border-b border-ink/25 focus:border-ink py-2 text-sm focus:outline-none"
                />
              </label>
            </div>
          </fieldset>

          {error && (
            <p className="text-sm text-red" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-ink text-cream text-[11px] uppercase tracking-widest-plus rounded-brand px-8 py-4 hover:bg-red transition-colors disabled:opacity-50"
          >
            {submitting ? "Placing order…" : `Place order — ${formatPrice(total)}`}
          </button>
        </form>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="border border-ink/15 rounded-brand p-6">
            <h2 className="font-display text-xl mb-6">Order summary</h2>
            <ul className="space-y-4 mb-6">
              {cart.map((item) => (
                <li key={item.key} className="flex gap-3 text-sm">
                  <div className="relative w-12 h-14 bg-cream-dark rounded-brand overflow-hidden shrink-0">
                    {item.imageSrc ? (
                      <Image
                        src={item.imageSrc}
                        alt=""
                        fill
                        sizes="48px"
                        unoptimized
                        className="object-cover"
                      />
                    ) : null}
                    <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[10px] text-cream">
                      {item.qty}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-ink truncate">{item.name}</p>
                    {(item.color || item.size) && (
                      <p className="text-[10px] uppercase tracking-widest text-ink/60 mt-0.5">
                        {[item.color, item.size].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </div>
                  <span className="text-ink/80 whitespace-nowrap">
                    {formatPrice(item.price * item.qty, item.currency)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="space-y-2 text-sm border-t border-ink/15 pt-4">
              <div className="flex justify-between">
                <dt className="text-ink/60">Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink/60">Shipping</dt>
                <dd>{subtotal >= 2999 ? "Free" : formatPrice(SHIPPING)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink/60">GST (5%)</dt>
                <dd>{formatPrice(tax)}</dd>
              </div>

              <div className="flex justify-between border-t border-ink/15 pt-3 mt-2">
                <dt className="font-display text-base">Total</dt>
                <dd className="font-display text-base">{formatPrice(total)}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
