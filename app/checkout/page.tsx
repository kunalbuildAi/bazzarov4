"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import { CreditCard, Banknote, Sparkles, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/format";
import { saveOrder } from "@/lib/lastOrder";
import type { Order } from "@/lib/data/orders";
import { cn } from "@/lib/cn";
import { createMedusaOrder } from "@/lib/medusa";

type Status = "form" | "submitting";

const SHIPPING = 149;
const TAX_RATE = 0.05;
const ONLINE_DISCOUNT_PERCENT = 0.05;

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, subtotal, clearCart } = useStore();
  const [status, setStatus] = useState<Status>("form");
  const [paymentMethod, setPaymentMethod] = useState<"online" | "cod">("online");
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

  const isOnline = paymentMethod === "online";
  const onlineDiscount = isOnline ? Math.round(subtotal * ONLINE_DISCOUNT_PERCENT) : 0;
  const shippingCost = cart.length > 0 && subtotal < 2999 ? SHIPPING : 0;
  const taxableAmount = Math.max(0, subtotal - onlineDiscount);
  const tax = Math.round(taxableAmount * TAX_RATE);
  const total = Math.max(0, subtotal - onlineDiscount + shippingCost + (cart.length > 0 ? tax : 0));

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setError("");
    setStatus("submitting");

    // Attempt to place order through live Medusa backend
    let orderId = `BAZ-2026-${String(Math.floor(Math.random() * 9000) + 1000)}`;
    try {
      const medusaOrder = await createMedusaOrder({
        email: form.email,
        name: form.name,
        address: form.address,
        city: form.city,
        postcode: form.postcode,
        paymentMethod,
        items: cart.map((item) => ({
          productSlug: item.productSlug,
          qty: item.qty,
          color: item.color,
          size: item.size,
        })),
      });

      if (medusaOrder) {
        orderId = medusaOrder.displayId
          ? `BAZ-#${medusaOrder.displayId}`
          : medusaOrder.id;
      }
    } catch (err) {
      console.error("Medusa order placement error:", err);
    }
    const order: Order = {
      id: orderId,
      placedAt: new Date().toISOString(),
      status: "processing",
      total,
      currency: "INR",
      paymentMethod,
      discount: onlineDiscount,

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
                  <option value="India">India</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                  <option value="United Arab Emirates">United Arab Emirates</option>
                </select>
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-[11px] uppercase tracking-widest-plus text-ink/60 mb-3">
              Payment Method
            </legend>

            {/* 5% Online Discount Offer Banner */}
            <div className="mb-4 flex items-center justify-between gap-3 p-3.5 rounded-brand bg-red/5 border border-red/20 text-red">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="shrink-0" />
                <span className="text-xs font-semibold tracking-wide">
                  SPECIAL OFFER: Get 5% Extra OFF When You Pay Online!
                </span>
              </div>
              <span className="text-[10px] uppercase font-mono tracking-widest bg-red text-cream px-2 py-0.5 rounded-full font-bold shrink-0">
                SAVE 5%
              </span>
            </div>

            <div className="grid gap-3.5">
              {/* Option 1: Pay Online (5% OFF) */}
              <div
                onClick={() => setPaymentMethod("online")}
                className={cn(
                  "relative flex cursor-pointer items-start gap-4 rounded-brand border p-4.5 transition-all",
                  isOnline
                    ? "border-ink bg-ink/[0.03] ring-1 ring-ink shadow-xs"
                    : "border-ink/15 hover:border-ink/30 bg-transparent"
                )}
              >
                <input
                  type="radio"
                  id="pay-online"
                  name="paymentMethod"
                  value="online"
                  checked={isOnline}
                  onChange={() => setPaymentMethod("online")}
                  className="mt-1 size-4 accent-ink cursor-pointer"
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label htmlFor="pay-online" className="flex items-center gap-2 cursor-pointer font-semibold text-sm text-ink">
                      <CreditCard size={16} className="text-ink" />
                      <span>Pay Online (UPI / Cards / Netbanking)</span>
                    </label>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                      ⚡ Extra 5% OFF Applied
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink/65 leading-relaxed">
                    Instant 5% discount deducted at checkout. Fast & secure checkout with Google Pay, PhonePe, Paytm, UPI, Cards, or Netbanking.
                  </p>

                  {/* Form fields for online payment details */}
                  {isOnline && (
                    <div className="mt-4 pt-4 border-t border-ink/10 space-y-4">
                      <div className="grid sm:grid-cols-[1fr_120px_80px] gap-4">
                        <label className="block sm:col-span-3">
                          <span className="text-[11px] uppercase tracking-wider text-ink/60">Card Number or UPI ID</span>
                          <input
                            type="text"
                            value={form.cardNumber}
                            onChange={(e) => update("cardNumber", e.target.value)}
                            placeholder="Card Number or yourname@upi"
                            disabled={submitting}
                            className="w-full bg-transparent border-b border-ink/25 focus:border-ink py-2 text-sm focus:outline-none"
                          />
                        </label>
                        <label className="block sm:col-span-2">
                          <span className="text-[11px] uppercase tracking-wider text-ink/60">Expiry (if card)</span>
                          <input
                            type="text"
                            value={form.expiry}
                            onChange={(e) => update("expiry", e.target.value)}
                            placeholder="MM / YY"
                            disabled={submitting}
                            className="w-full bg-transparent border-b border-ink/25 focus:border-ink py-2 text-sm focus:outline-none"
                          />
                        </label>
                        <label className="block">
                          <span className="text-[11px] uppercase tracking-wider text-ink/60">CVC</span>
                          <input
                            type="text"
                            value={form.cvc}
                            onChange={(e) => update("cvc", e.target.value)}
                            placeholder="CVC"
                            disabled={submitting}
                            className="w-full bg-transparent border-b border-ink/25 focus:border-ink py-2 text-sm focus:outline-none"
                          />
                        </label>
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-ink/55 pt-1">
                        <ShieldCheck size={14} className="text-emerald-700 shrink-0" />
                        <span>256-bit encrypted checkout. Flat 5% online discount ({formatPrice(onlineDiscount)}) applied.</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Option 2: Cash on Delivery */}
              <div
                onClick={() => setPaymentMethod("cod")}
                className={cn(
                  "relative flex cursor-pointer items-start gap-4 rounded-brand border p-4.5 transition-all",
                  !isOnline
                    ? "border-ink bg-ink/[0.03] ring-1 ring-ink shadow-xs"
                    : "border-ink/15 hover:border-ink/30 bg-transparent"
                )}
              >
                <input
                  type="radio"
                  id="pay-cod"
                  name="paymentMethod"
                  value="cod"
                  checked={!isOnline}
                  onChange={() => setPaymentMethod("cod")}
                  className="mt-1 size-4 accent-ink cursor-pointer"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="pay-cod" className="flex items-center gap-2 cursor-pointer font-semibold text-sm text-ink">
                      <Banknote size={16} className="text-ink" />
                      <span>Cash on Delivery (COD)</span>
                    </label>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-ink/50">
                      Standard Price
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink/65 leading-relaxed">
                    Pay with cash or UPI at your doorstep upon package arrival. (5% online discount not applicable).
                  </p>
                </div>
              </div>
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
            className="w-full bg-ink text-cream text-[11px] uppercase tracking-widest-plus rounded-brand px-8 py-4 hover:bg-red transition-colors disabled:opacity-50 font-semibold"
          >
            {submitting ? "Placing order…" : `Place order — ${formatPrice(total)}`}
          </button>
        </form>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="border border-ink/15 rounded-brand p-6 bg-cream/30">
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

            <dl className="space-y-2.5 text-sm border-t border-ink/15 pt-4">
              <div className="flex justify-between">
                <dt className="text-ink/60">Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink/60">Shipping</dt>
                <dd>{subtotal >= 2999 ? "Free" : formatPrice(SHIPPING)}</dd>
              </div>

              {/* 5% Online Discount Line Item */}
              {isOnline && onlineDiscount > 0 ? (
                <div className="flex justify-between text-red font-medium">
                  <dt className="flex items-center gap-1.5">
                    <Sparkles size={13} />
                    <span>Online Payment (5% OFF)</span>
                  </dt>
                  <dd>-{formatPrice(onlineDiscount)}</dd>
                </div>
              ) : null}

              <div className="flex justify-between">
                <dt className="text-ink/60">GST (5%)</dt>
                <dd>{formatPrice(tax)}</dd>
              </div>

              <div className="flex justify-between border-t border-ink/15 pt-3 mt-2">
                <dt className="font-display text-base">Total</dt>
                <dd className="font-display text-base font-semibold">{formatPrice(total)}</dd>
              </div>
            </dl>

            {/* Savings Callout Banner in Summary */}
            {isOnline && onlineDiscount > 0 ? (
              <div className="mt-4 rounded-brand bg-emerald-600/10 border border-emerald-600/20 p-2.5 text-center text-xs text-emerald-800 font-medium flex items-center justify-center gap-1.5">
                <Sparkles size={13} className="shrink-0 text-emerald-700" />
                <span>You saved <strong>{formatPrice(onlineDiscount)}</strong> with Online Payment!</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setPaymentMethod("online")}
                className="mt-4 block w-full rounded-brand border border-dashed border-red/40 bg-red/5 p-2.5 text-center text-xs text-red hover:bg-red/10 transition-colors"
              >
                ⚡ Switch to <strong>Online Payment</strong> to save <strong>5% ({formatPrice(Math.round(subtotal * 0.05))})</strong>!
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
