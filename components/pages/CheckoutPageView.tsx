import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Lock, ArrowUpRight, UserCheck } from "lucide-react";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { formatPrice } from "@/lib/format";
import { checkoutQuote } from "@/lib/checkoutPolicy";

const PENDING_CHECKOUT_KEY = "bazzaro-checkout-pending-v1";

export function CheckoutPageView() {
  const { cart, subtotal } = useStore();
  const { isLoggedIn, profileStatus } = useAuth();
  const [needsReview,setNeedsReview] = useState(false);
  useEffect(()=>{
    try { setNeedsReview(Boolean(window.sessionStorage.getItem(PENDING_CHECKOUT_KEY))); } catch {}
  },[]);
  // A real Woo product/variation mapping and tested Razorpay integration are
  // prerequisites. Do not collect recipient PII or call a legacy checkout API.
  const safeSubtotal = Number.isFinite(subtotal)&&subtotal>=0?subtotal:0;
  const {shippingCost,total}=checkoutQuote(safeSubtotal,cart.length>0,"cod");

  if(!cart.length) return (
    <div className="bg-canvas min-h-screen text-ink flex items-center justify-center p-6">
      <div className="bg-surface rounded-brand p-10 sm:p-14 border border-line shadow-card text-center max-w-md w-full">
        <span className="text-xs uppercase tracking-widest text-brand-cocoa font-medium">Checkout</span>
        <h1 className="font-serif text-3xl mt-2 text-ink">Your Bag is Empty</h1>
        <p className="text-sm text-muted mt-2">You have no items in your shopping bag yet.</p>
        <Link href="/shop/" className="mt-8 inline-flex items-center gap-2 px-8 py-3.5 rounded-brand bg-brand-cocoa text-ivory text-xs uppercase tracking-widest font-semibold">Explore Collection <ArrowUpRight size={14}/></Link>
      </div>
    </div>
  );

  return (
    <div className="bg-canvas min-h-screen text-ink py-10 md:py-16">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8">
        <nav aria-label="Breadcrumb" className="micro-label text-cocoa">
          <Link href="/shop/" className="hover:text-espresso">Catalogue</Link>
          <span className="mx-2 text-line" aria-hidden="true">/</span>
          <span className="text-espresso">Checkout</span>
        </nav>
        <h1 className="font-serif text-4xl sm:text-5xl mt-4">Checkout</h1>
        <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 mt-10 items-start">
          <section className="bg-surface rounded-brand p-7 sm:p-9 border border-line shadow-card space-y-6">
            <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center"><Lock size={20}/></div>
            <h2 className="font-serif text-2xl">Checkout temporarily unavailable</h2>
            <p role="status" className="text-sm text-muted leading-relaxed">
              {needsReview ? "A previous checkout attempt still needs confirmation. Please contact customer support with your reference before placing a new order. Your bag is saved."
                : "Secure checkout is being verified. Your bag is saved; you can continue browsing while we complete the verification."}
            </p>
            <div className="text-sm border-t border-line pt-4 flex flex-wrap items-center gap-3">
              <UserCheck size={18}/>
              <span>{isLoggedIn ? (profileStatus==="ready" ? "Mobile and saved account verified." : "Mobile verified. Account storage is not yet available.") : "A verified mobile account will be required for the new checkout."}</span>
              <Link href="/account/" className="underline font-medium">{isLoggedIn?"Manage account":"Sign in"}</Link>
            </div>
            <p className="text-xs text-muted">Cash on delivery and Razorpay will be available only after verification. No guest or prepaid order can be submitted here.</p>
            <button type="button" disabled className="w-full bg-brand-cocoa text-ivory text-xs uppercase tracking-widest rounded-brand px-8 py-4 opacity-50 font-semibold flex items-center justify-center gap-2">
              <Lock size={14}/> Checkout unavailable
            </button>
            <div className="flex items-center gap-3 flex-wrap text-sm">
              <Link href="/shop/" className="underline">Continue shopping</Link>
              <Link href="/contact/" className="underline">Contact support</Link>
            </div>
          </section>
          <aside className="lg:sticky lg:top-28 bg-surface rounded-brand p-7 border border-line shadow-card space-y-6">
            <h2 className="font-serif text-xl">Your bag · {cart.length} {cart.length===1?"item":"items"}</h2>
            <ul className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
              {cart.map(item=>(
                <li key={item.key} className="flex gap-4 items-center text-sm pb-3 border-b border-line/40">
                  <div className="relative w-14 h-16 bg-canvas rounded-brand overflow-hidden shrink-0">
                    {item.imageSrc && <Image src={item.imageSrc} alt="" fill sizes="56px" unoptimized className="object-cover"/>}
                  </div>
                  <div className="flex-1 min-w-0"><p className="text-ink font-medium truncate">{item.name}</p><p className="text-xs text-muted">Qty {item.qty} {item.color||item.size? "· "+[item.color,item.size].filter(Boolean).join(" · "):""}</p></div>
                  <span className="font-sans tabular-nums text-xs whitespace-nowrap">{formatPrice(item.price*item.qty,item.currency)}</span>
                </li>
              ))}
            </ul>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between"><dt>Bag subtotal</dt><dd>{formatPrice(safeSubtotal)}</dd></div>
              <div className="flex justify-between"><dt>Estimated delivery</dt><dd>{shippingCost===0?"Free":formatPrice(shippingCost)}</dd></div>
              <div className="flex justify-between border-t border-line pt-3"><dt>Estimated total</dt><dd>{formatPrice(total)}</dd></div>
            </dl>
            <p className="text-xs text-muted">Displayed amounts are estimates, not a verified order quote. GST is included in product prices. Free delivery above ₹999; ₹99 otherwise. 5% off prepaid orders once checkout is verified.</p>
          </aside>
        </div>
      </div>
    </div>
  );
}
