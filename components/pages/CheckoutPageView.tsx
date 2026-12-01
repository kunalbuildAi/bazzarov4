import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import { CreditCard, Banknote, ShieldCheck, CheckCircle2, Lock, ArrowUpRight, UserCheck } from "lucide-react";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { formatPrice } from "@/lib/format";
import { saveOrder } from "@/lib/lastOrder";
import type { Order } from "@/lib/data/orders";
import { cn } from "@/lib/cn";
import { createMedusaOrder } from "@/lib/medusa";
import { wordpressEnabled, createWordPressOrder } from "@/lib/wordpress";

type Status = "form" | "submitting";

const SHIPPING = 149;
const TAX_RATE = 0.05;
const ONLINE_DISCOUNT_PERCENT = 0.05;

export function CheckoutPageView() {
  const router = useRouter();
  const { cart, subtotal, clearCart } = useStore();
  const { user, isLoggedIn, addOrder } = useAuth();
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

  // Pre-fill user profile and default shipping address if logged in
  useEffect(() => {
    if (user) {
      const defaultAddr = user.addresses.find((a) => a.isDefault) || user.addresses[0];
      setForm((prev) => ({
        ...prev,
        name: prev.name || user.fullName || "",
        email: prev.email || user.email || "",
        address: prev.address || defaultAddr?.street || "",
        city: prev.city || defaultAddr?.city || "",
        postcode: prev.postcode || defaultAddr?.pincode || "",
        country: defaultAddr?.country || prev.country || "India",
      }));
    }
  }, [user]);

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

    let orderId = `BAZ-2026-${String(Math.floor(Math.random() * 9000) + 1000)}`;
    try {
      if (wordpressEnabled) {
        const wpOrder = await createWordPressOrder({
          email: form.email,
          name: form.name,
          phone: user?.phone || "",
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

        if (wpOrder) {
          orderId = wpOrder.orderNumber
            ? `BAZ-#${wpOrder.orderNumber}`
            : wpOrder.id;
        }
      } else {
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
      }
    } catch (err) {
      console.error("Order placement error:", err);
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
      eta: "Insured Air Transit · 2–4 Business Days",
    };
    saveOrder(order);

    // Persist to user's registered account history
    if (addOrder) {
      addOrder({
        id: orderId,
        date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
        total: `₹${total.toLocaleString("en-IN")}`,
        status: "Processing",
        itemsCount: cart.reduce((acc, it) => acc + it.qty, 0),
        itemsSummary: cart.map((it) => `${it.qty}× ${it.name}`).join(", "),
        eta: "Insured Air Transit · 2–4 Business Days",
      });
    }

    clearCart();
    router.push(`/checkout/success/?id=${orderId}`);
  }

  if (cart.length === 0) {
    return (
      <div className="bg-canvas min-h-screen text-ink flex items-center justify-center p-6">
        <div className="bg-surface rounded-brand p-10 sm:p-14 border border-line shadow-card text-center max-w-md w-full">
          <span className="text-xs uppercase tracking-widest text-brand-cocoa font-medium">Checkout</span>
          <h1 className="font-serif text-3xl mt-2 text-ink">Your Bag is Empty</h1>
          <p className="text-sm text-muted mt-2">
            You have no items in your shopping bag yet.
          </p>
          <div className="mt-8">
            <Link
              href="/shop/"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-brand bg-brand-cocoa text-ivory text-xs uppercase tracking-widest-plus hover:bg-ink transition-all font-semibold"
            >
              <span>Explore Collection</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <div className="bg-canvas min-h-screen text-ink py-10 md:py-16">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8">
        <nav aria-label="Breadcrumb" className="micro-label text-cocoa">
          <Link href="/shop/" className="hover:text-espresso">
            Catalogue
          </Link>
          <span className="mx-2 text-line" aria-hidden="true">/</span>
          <span className="text-espresso">Checkout Sanctuary</span>
        </nav>

        <div className="flex flex-wrap items-baseline justify-between gap-4 mt-4 pb-6 border-b border-line">
          <div>
            <span className="foil-stamp text-xs">INSURED ATELIER TRANSIT</span>
            <h1 className="font-serif text-3xl sm:text-5xl text-ink mt-1">Checkout Sanctuary</h1>
          </div>
          <div className="flex items-center gap-2 text-xs font-sans tabular-nums text-cocoa bg-caramel/10 px-3.5 py-1 rounded-brand border border-caramel/25">
            <Lock size={12} className="text-caramel" />
            <span>256-Bit Encrypted TLS</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 mt-10 items-start">
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Account Status Indicator */}
            {isLoggedIn ? (
              <div className="bg-surface border border-line rounded-brand p-4 sm:p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-ink text-surface flex items-center justify-center shrink-0">
                    <UserCheck size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-ink truncate">
                      Signed in as {user?.fullName || "Member"}
                    </div>
                    <div className="text-[11px] text-ink/60 truncate font-sans tabular-nums">
                      {user?.phone ? `+91 ${user.phone}` : user?.email} · Default dispatch details pre-filled
                    </div>
                  </div>
                </div>
                <Link
                  href="/account/"
                  className="text-micro uppercase font-sans tracking-widest text-brand-cocoa hover:text-ink font-semibold shrink-0"
                >
                  Manage
                </Link>
              </div>
            ) : (
              <div className="bg-surface border border-line/80 rounded-brand p-4 sm:p-5 flex items-center justify-between gap-4">
                <div className="text-xs text-ink/80">
                  Have an account with saved addresses?{" "}
                  <Link
                    href="/account/"
                    className="font-semibold text-brand-cocoa hover:underline"
                  >
                    Sign in with OTP
                  </Link>
                </div>
                <Link
                  href="/account/"
                  className="text-micro uppercase font-sans tracking-widest px-3 py-1.5 rounded-brand border border-line text-ink hover:border-ink transition-colors shrink-0"
                >
                  Sign In
                </Link>
              </div>
            )}

            <div className="bg-surface rounded-brand p-7 sm:p-9 border border-line shadow-card space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-line/60">
                <span className="micro-label text-caramel">01 · RECIPIENT INFORMATION</span>
                <span className="text-xs text-ink/50 font-sans">* Required for Air Waybill</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block sm:col-span-2">
                  <span className="micro-label text-cocoa text-micro">Email Dispatch Address *</span>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="eleanor@domain.com"
                    disabled={submitting}
                    className="w-full bg-canvas/40 border border-line rounded-brand px-4 py-3 mt-1.5 text-sm text-ink placeholder:text-ink/35 focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition-all disabled:opacity-50"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="micro-label text-cocoa text-micro">Recipient Full Name *</span>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Full legal name"
                    disabled={submitting}
                    className="w-full bg-canvas/40 border border-line rounded-brand px-4 py-3 mt-1.5 text-sm text-ink placeholder:text-ink/35 focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition-all disabled:opacity-50"
                  />
                </label>
              </div>
            </div>

            <div className="bg-surface rounded-brand p-7 sm:p-9 border border-line shadow-card space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-line/60">
                <span className="micro-label text-caramel">02 · DISPATCH DESTINATION</span>
                <span className="text-xs text-ink/50 font-sans">Tamper-Proof Delivery</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block sm:col-span-2">
                  <span className="micro-label text-cocoa text-micro">Street Address &amp; Suite *</span>
                  <input
                    type="text"
                    required
                    value={form.address}
                    onChange={(e) => update("address", e.target.value)}
                    placeholder="Flat / Villa / Building, Street"
                    disabled={submitting}
                    className="w-full bg-canvas/40 border border-line rounded-brand px-4 py-3 mt-1.5 text-sm text-ink placeholder:text-ink/35 focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition-all disabled:opacity-50"
                  />
                </label>
                <label className="block">
                  <span className="micro-label text-cocoa text-micro">City *</span>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => update("city", e.target.value)}
                    placeholder="City / District"
                    disabled={submitting}
                    className="w-full bg-canvas/40 border border-line rounded-brand px-4 py-3 mt-1.5 text-sm text-ink placeholder:text-ink/35 focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition-all disabled:opacity-50"
                  />
                </label>
                <label className="block">
                  <span className="micro-label text-cocoa text-micro">Pincode / Postal Code *</span>
                  <input
                    type="text"
                    required
                    value={form.postcode}
                    onChange={(e) => update("postcode", e.target.value)}
                    placeholder="Pincode"
                    disabled={submitting}
                    className="w-full bg-canvas/40 border border-line rounded-brand px-4 py-3 mt-1.5 text-sm text-ink placeholder:text-ink/35 focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition-all disabled:opacity-50"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="micro-label text-cocoa text-micro">Country *</span>
                  <select
                    required
                    value={form.country}
                    onChange={(e) => update("country", e.target.value)}
                    disabled={submitting}
                    className="w-full bg-canvas/40 border border-line rounded-brand px-4 py-3 mt-1.5 text-sm text-ink focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition-all disabled:opacity-50"
                  >
                    <option value="India">India (Insured Air Express)</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="United Arab Emirates">United Arab Emirates</option>
                    <option value="Singapore">Singapore</option>
                    <option value="France">France</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="bg-surface rounded-brand p-7 sm:p-9 border border-line shadow-card space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-line/60">
                <span className="micro-label text-caramel">03 · PAYMENT METHOD</span>
                <span className="text-xs text-caramel font-sans tabular-nums font-medium">⚡ 5% Instant Savings</span>
              </div>

              <div className="flex items-center justify-between gap-3 p-4 rounded-brand bg-caramel/10 border border-caramel/30 text-cocoa">
                <div className="flex items-center gap-2.5">
                                    <span className="text-xs font-semibold tracking-wide">
                    Atelier Privilege: 5% Additional Saving on Prepaid Dispatches
                  </span>
                </div>
                <span className="text-micro uppercase font-sans tabular-nums px-2 py-0.5 rounded-brand bg-caramel text-ivory font-bold shrink-0">
                  SAVE 5%
                </span>
              </div>

              <div className="space-y-4">
                <div
                  onClick={() => setPaymentMethod("online")}
                  className={cn(
                    "relative rounded-brand border p-5 transition-all cursor-pointer",
                    isOnline
                      ? "border-caramel bg-caramel/5 ring-1 ring-caramel "
                      : "border-line hover:border-brand-caramel bg-canvas/30"
                  )}
                >
                  <div className="flex items-start gap-4">
                    <input
                      type="radio"
                      id="pay-online"
                      name="paymentMethod"
                      value="online"
                      checked={isOnline}
                      onChange={() => setPaymentMethod("online")}
                      className="mt-1 size-4 accent-caramel cursor-pointer"
                    />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label htmlFor="pay-online" className="flex items-center gap-2 cursor-pointer font-semibold text-sm text-ink">
                          <CreditCard size={16} className="text-cocoa" />
                          <span>Prepaid Online (UPI / GPay / Cards / Netbanking)</span>
                        </label>
                        <span className="inline-flex items-center gap-1 rounded-brand bg-success/15 px-2.5 py-0.5 text-micro font-bold uppercase tracking-wider text-success">
                          ✓ 5% Off Deducted
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-ink/70 leading-relaxed font-sans">
                        Instant 5% discount deducted at checkout. Full support for UPI, Credit/Debit cards, and Netbanking.
                      </p>

                      {isOnline && (
                        <div className="mt-4 pt-4 border-t border-line/60 space-y-4">
                          <div className="grid sm:grid-cols-[1fr_120px_80px] gap-4">
                            <label className="block sm:col-span-3">
                              <span className="micro-label text-cocoa text-micro">Card Number or UPI ID</span>
                              <input
                                type="text"
                                value={form.cardNumber}
                                onChange={(e) => update("cardNumber", e.target.value)}
                                placeholder="Card Number or yourname@upi"
                                disabled={submitting}
                                className="w-full bg-canvas/40 border border-line rounded-brand px-4 py-2.5 mt-1 text-sm text-ink focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel"
                              />
                            </label>
                            <label className="block sm:col-span-2">
                              <span className="micro-label text-cocoa text-micro">Expiry (MM / YY)</span>
                              <input
                                type="text"
                                value={form.expiry}
                                onChange={(e) => update("expiry", e.target.value)}
                                placeholder="MM / YY"
                                disabled={submitting}
                                className="w-full bg-canvas/40 border border-line rounded-brand px-4 py-2.5 mt-1 text-sm text-ink focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel"
                              />
                            </label>
                            <label className="block">
                              <span className="micro-label text-cocoa text-micro">CVC</span>
                              <input
                                type="text"
                                value={form.cvc}
                                onChange={(e) => update("cvc", e.target.value)}
                                placeholder="CVC"
                                disabled={submitting}
                                className="w-full bg-canvas/40 border border-line rounded-brand px-4 py-2.5 mt-1 text-sm text-ink focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel"
                              />
                            </label>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-success pt-1 font-medium">
                            <ShieldCheck size={14} className="shrink-0" />
                            <span>Extra 5% Online Discount (-{formatPrice(onlineDiscount)}) applied.</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => setPaymentMethod("cod")}
                  className={cn(
                    "relative rounded-brand border p-5 transition-all cursor-pointer",
                    !isOnline
                      ? "border-caramel bg-caramel/5 ring-1 ring-caramel "
                      : "border-line hover:border-brand-caramel bg-canvas/30"
                  )}
                >
                  <div className="flex items-start gap-4">
                    <input
                      type="radio"
                      id="pay-cod"
                      name="paymentMethod"
                      value="cod"
                      checked={!isOnline}
                      onChange={() => setPaymentMethod("cod")}
                      className="mt-1 size-4 accent-caramel cursor-pointer"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <label htmlFor="pay-cod" className="flex items-center gap-2 cursor-pointer font-semibold text-sm text-ink">
                          <Banknote size={16} className="text-cocoa" />
                          <span>Cash on Delivery (COD)</span>
                        </label>
                        <span className="text-micro uppercase font-sans tracking-wider text-ink/50">
                          Standard
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-ink/70 leading-relaxed font-sans">
                        Pay upon courier arrival. (Online 5% discount is not applicable to COD).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <p className="text-xs text-error bg-error/10 p-4 rounded-brand border border-error/20" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-brand-cocoa text-ivory text-xs uppercase tracking-widest rounded-brand px-8 py-4 hover:bg-ink transition-all duration-300 disabled:opacity-50 font-semibold cursor-pointer flex items-center justify-center gap-2"
            >
              <Lock size={14} className="text-champagne" />
              <span>
                {submitting ? "Placing Your Order…" : `Place Order : ${formatPrice(total)}`}
              </span>
            </button>
          </form>

          <aside className="lg:sticky lg:top-28">
            <div className="bg-surface rounded-brand p-7 border border-line shadow-card space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-line">
                <div>
                  <span className="text-xs uppercase tracking-widest text-brand-cocoa font-medium">SUMMARY</span>
                  <h2 className="font-serif text-xl text-ink mt-0.5">Order Details</h2>
                </div>
                <span className="text-xs text-cocoa font-sans tabular-nums">
                  {cart.length} Item{cart.length === 1 ? "" : "s"}
                </span>
              </div>

              <ul className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <li key={item.key} className="flex gap-4 items-center text-sm pb-3 border-b border-line/40">
                    <div className="relative w-14 h-16 bg-canvas rounded-brand overflow-hidden shrink-0 border border-line/60">
                      {item.imageSrc ? (
                        <Image
                          src={item.imageSrc}
                          alt=""
                          fill
                          sizes="56px"
                          unoptimized
                          className="object-cover"
                        />
                      ) : null}
                      <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-brand bg-espresso px-1 text-micro text-ivory">
                        {item.qty}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-ink font-medium truncate text-sm">{item.name}</p>
                      {(item.color || item.size) && (
                        <p className="micro-label text-cocoa/80 text-micro mt-0.5">
                          {[item.color, item.size].filter(Boolean).join(" · ")}
                        </p>
                      )}
                    </div>
                    <span className="font-sans tabular-nums text-xs text-ink/85 whitespace-nowrap">
                      {formatPrice(item.price * item.qty, item.currency)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="space-y-2.5 text-sm font-sans pt-2">
                <div className="flex justify-between text-ink/75">
                  <dt>Subtotal</dt>
                  <dd className="font-sans tabular-nums">{formatPrice(subtotal)}</dd>
                </div>

                <div className="flex justify-between text-ink/75">
                  <dt>Shipping (Insured Express Delivery)</dt>
                  <dd className="font-sans tabular-nums">{subtotal >= 2999 ? "Free" : formatPrice(SHIPPING)}</dd>
                </div>

                {isOnline && onlineDiscount > 0 ? (
                  <div className="flex justify-between text-success font-medium">
                    <dt className="flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="text-success" />
                      <span>Online Discount (5% OFF)</span>
                    </dt>
                    <dd className="font-sans tabular-nums">-{formatPrice(onlineDiscount)}</dd>
                  </div>
                ) : null}

                <div className="flex justify-between text-ink/75">
                  <dt>GST (Included)</dt>
                  <dd className="font-sans tabular-nums">{formatPrice(tax)}</dd>
                </div>

                <div className="flex justify-between items-baseline border-t border-line pt-4 mt-2">
                  <dt className="font-serif text-lg text-ink">Total Amount</dt>
                  <dd className="font-serif text-2xl text-brand-cocoa font-semibold">
                    {formatPrice(total)}
                  </dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-line/60 flex items-center gap-3 text-xs text-cocoa">
                <ShieldCheck size={16} className="text-caramel shrink-0" />
                <span>Includes signature gift box, dust pouch &amp; Certificate of Authenticity.</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
