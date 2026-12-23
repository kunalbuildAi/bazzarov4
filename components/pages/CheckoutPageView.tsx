import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Banknote, CreditCard, ShieldCheck, Lock, ArrowUpRight, UserCheck } from "lucide-react";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { formatPrice } from "@/lib/format";
import { saveOrder } from "@/lib/lastOrder";
import type { Order } from "@/lib/data/orders";
import { createWordPressOrder } from "@/lib/wordpress";
import { checkoutQuote, reviewCodOrder } from "@/lib/checkoutPolicy";
import { checkCommerceCheckout, beginHostedCheckout, type CommerceCapability } from "@/lib/checkoutGateway";
import { trackCommerce } from "@/lib/analytics";

type Status = "form" | "submitting" | "needs-review";
const PENDING_CHECKOUT_KEY = "bazzaro-checkout-pending-v1";

export function CheckoutPageView() {
  const router = useRouter();
  const { cart, subtotal, clearCart } = useStore();
  const { user, isLoggedIn, identityKey } = useAuth();
  const lastIdentity = useRef<string | null>(null);
  const [status, setStatus] = useState<Status>("form");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "online">("cod");
  const [commerce, setCommerce] = useState<CommerceCapability | null>(null);
  const [capabilityChecked, setCapabilityChecked] = useState(false);
  const razorpayOrigin = commerce?.razorpayOrigin ?? null;
  const canSubmit = paymentMethod === "cod" ? commerce?.cod === true : !!razorpayOrigin;
  const submittingRef = useRef(false);
  const requestIdRef = useRef<string | null>(null);
  const trackedCheckout = useRef(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    email: "",
    name: "",
    address: "",
    city: "",
    postcode: "",
    phone: "",
  });

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(PENDING_CHECKOUT_KEY)) {
        setStatus("needs-review");
        setError("A previous checkout attempt still needs confirmation. Please contact support before placing another order.");
      }
    } catch { /* storage may be unavailable */ }
  }, []);

  useEffect(() => {
    let active = true;
    checkCommerceCheckout().then((result) => { if (active) { setCommerce(result); setCapabilityChecked(true); if (result && !result.cod && result.razorpayOrigin) setPaymentMethod("online"); } });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (cart.length && !trackedCheckout.current) {
      trackedCheckout.current = true;
      trackCommerce("begin_checkout", cart);
    }
  }, [cart]);

  // Verified profile data can pre-fill a guest checkout, not authorize order ownership.
  useEffect(() => {
    const previous=lastIdentity.current;
    lastIdentity.current=identityKey;
    if (previous && previous !== identityKey) {
      setForm({email:"",name:"",address:"",city:"",postcode:"",phone:""});
      return;
    }
    if (user) {
      const defaultAddr = user.addresses.find((a) => a.isDefault) || user.addresses[0];
      setForm((prev) => ({
        ...prev,
        name: prev.name || user.fullName || "",
        email: prev.email || user.email || "",
        address: prev.address || defaultAddr?.addressLine1 || "",
        city: prev.city || defaultAddr?.city || "",
        postcode: prev.postcode || defaultAddr?.postalCode || "",
        phone: prev.phone || user.phone || "",
      }));
    }
  }, [user, identityKey]);

  const { shippingCost, discount, total } = checkoutQuote(subtotal, cart.length > 0, paymentMethod);

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submittingRef.current || status !== "form" || cart.length === 0) return;
    if (!commerce || !canSubmit) { setError("Secure checkout is currently unavailable. Your bag is saved."); return; }
    const phone = form.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (!/^[6-9]\d{9}$/.test(phone) || !/^\d{6}$/.test(form.postcode.trim())) {
      setError("Enter a valid Indian mobile number and six-digit pincode.");
      return;
    }
    submittingRef.current = true;
    setError("");
    setStatus("submitting");

    try {
      requestIdRef.current ??= crypto.randomUUID();
      try { window.sessionStorage.setItem(PENDING_CHECKOUT_KEY, requestIdRef.current); } catch {}
      const orderInput = {
        email: form.email.trim(),
        name: form.name.trim(),
        phone,
        address: form.address.trim(),
        city: form.city.trim(),
        postcode: form.postcode.trim(),
        paymentMethod,
        expectedTotal: total,
        currency: "INR" as const,
        clientRequestId: requestIdRef.current,
        items: cart.map((item) => ({
          productSlug: item.productSlug,
          qty: item.qty,
          color: item.color,
          size: item.size,
        })),
      };
      if (paymentMethod === "online") {
        if (!razorpayOrigin) throw new Error("Online payment unavailable");
        const hosted = await beginHostedCheckout(orderInput, commerce.origin, razorpayOrigin, total);
        if (!hosted) throw new Error("Payment handoff could not be verified");
        // Do not empty the cart or claim success before WooCommerce/Razorpay confirms payment.
        window.location.assign(hosted.url);
        return;
      }
      const wpOrder = await createWordPressOrder(orderInput, commerce.origin);
      const review = reviewCodOrder(wpOrder, total);
      if (review.kind !== "confirmed") {
        setError(review.message);
        setStatus("needs-review");
        return;
      }
      const orderId = review.id;
      const order: Order = {
        id: orderId,
        placedAt: new Date().toISOString(),
        status: "processing",
        total: review.total,
        currency: "INR",
        paymentMethod: "cod",
        serverConfirmed: true,
        items: cart.map((item) => ({
          slug: item.productSlug,
          name: item.name,
          price: item.price,
          currency: item.currency,
          qty: item.qty,
          color: item.color,
          size: item.size,
        })),
      };
      saveOrder(order);
      try { window.sessionStorage.removeItem(PENDING_CHECKOUT_KEY); } catch {}
      trackCommerce("order_submitted", cart);
      clearCart();
      router.push("/checkout/success/?id=" + encodeURIComponent(orderId));
    } catch {
      setError("We could not confirm your order. Your bag is still saved. Please contact support before trying again.");
      setStatus("needs-review");
    } finally {
      submittingRef.current = false;
    }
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
  const needsReview = status === "needs-review";

  return (
    <div className="bg-canvas min-h-screen text-ink py-10 md:py-16">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8">
        <nav aria-label="Breadcrumb" className="micro-label text-cocoa">
          <Link href="/shop/" className="hover:text-espresso">
            Catalogue
          </Link>
          <span className="mx-2 text-line" aria-hidden="true">/</span>
          <span className="text-espresso">Checkout</span>
        </nav>

        <div className="flex flex-wrap items-baseline justify-between gap-4 mt-4 pb-6 border-b border-line">
          <div>
            <span className="foil-stamp text-xs">INSURED ATELIER TRANSIT</span>
            <h1 className="font-serif text-3xl sm:text-5xl text-ink mt-1">Checkout</h1>
          </div>
          <div className="flex items-center gap-2 text-xs font-sans tabular-nums text-cocoa bg-caramel/10 px-3.5 py-1 rounded-brand border border-caramel/25">
            <Lock size={12} className="text-caramel" />
            <span>Secure checkout</span>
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
                      Mobile verified{user?.fullName ? ` · ${user.fullName}` : ""}
                    </div>
                    <div className="text-[11px] text-ink/60 truncate font-sans tabular-nums">
                      Account order linking is not available. This checkout is treated as a guest order.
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
                  <span className="micro-label text-cocoa text-micro">Email address *</span>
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
                  <span className="micro-label text-cocoa text-micro">Full name *</span>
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
                <label className="block sm:col-span-2">
                  <span className="micro-label text-cocoa text-micro">Mobile number *</span>
                  <input type="tel" required autoComplete="tel" value={form.phone}
                    onChange={(e) => update("phone", e.target.value)} placeholder="10-digit mobile number"
                    disabled={submitting} className="w-full bg-canvas/40 border border-line rounded-brand px-4 py-3 mt-1.5 text-sm text-ink focus:outline-none focus:ring-1 focus:ring-caramel" />
                </label>
              </div>
            </div>

            <div className="bg-surface rounded-brand p-7 sm:p-9 border border-line shadow-card space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-line/60">
                <span className="micro-label text-caramel">02 · DELIVERY ADDRESS</span>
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
                <div className="block sm:col-span-2">
                  <span className="micro-label text-cocoa text-micro">Country</span>
                  <p className="mt-1 text-sm text-ink">India</p>
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-brand p-7 sm:p-9 border border-line shadow-card space-y-4">
              <h2 className="micro-label text-caramel border-b border-line/60 pb-3">03 · PAYMENT METHOD</h2>
              <label className="flex items-start gap-4 rounded-brand border border-line p-5 cursor-pointer">
                <input type="radio" name="paymentMethod" value="cod" checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")} disabled={submitting || needsReview || !commerce?.cod} className="mt-1 accent-caramel" />
                <Banknote size={20} className="text-cocoa shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-sm text-ink">Cash on delivery (COD)</p>
                  <p className="mt-1 text-xs text-ink/70">{commerce?.cod ? "Pay when your order arrives." : "Cash on delivery is currently unavailable."}</p>
                </div>
              </label>
              {razorpayOrigin ? (
                <label className="flex items-start gap-4 rounded-brand border border-line p-5 cursor-pointer">
                  <input type="radio" name="paymentMethod" value="online" checked={paymentMethod === "online"}
                    onChange={() => setPaymentMethod("online")} disabled={submitting || needsReview} className="mt-1 accent-caramel" />
                  <CreditCard size={20} className="text-cocoa shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-sm text-ink">Pay online with Razorpay · 5% off</p>
                    <p className="mt-1 text-xs text-ink/70">Continue to our hosted payment page to complete your payment.</p>
                  </div>
                </label>
              ) : <p className="text-xs text-muted">Online payment is currently unavailable.</p>}

            </div>

            {error && (
              <p className="text-xs text-error bg-error/10 p-4 rounded-brand border border-error/20" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || needsReview || !canSubmit}
              className="w-full bg-brand-cocoa text-ivory text-xs uppercase tracking-widest rounded-brand px-8 py-4 hover:bg-ink transition-all duration-300 disabled:opacity-50 font-semibold cursor-pointer flex items-center justify-center gap-2"
            >
              <Lock size={14} className="text-champagne" />
              <span>
                {submitting ? "Placing your order…" : needsReview ? "Order needs review" : !canSubmit ? (capabilityChecked ? "Secure checkout unavailable" : "Checking checkout availability…") : `Place order · ${formatPrice(total)}`}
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
                  <dd className="font-sans tabular-nums">{shippingCost === 0 ? "Free" : formatPrice(shippingCost)}</dd>
                </div>

                {discount > 0 && <div className="flex justify-between text-success"><dt>Prepaid discount (5%)</dt><dd>-{formatPrice(discount)}</dd></div>}
                <div className="text-xs text-muted">GST is included in product prices.</div>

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
