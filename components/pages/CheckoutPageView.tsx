import Link from "next/link";
import { useState, useEffect } from "react";
import { Lock, UserCheck } from "lucide-react";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { reviewCart, type CommerceProduct } from "@/lib/commerceReview";
import { CartRows, CommerceEmpty, CommerceHeading, CommercePolicyLinks, CommerceSummary, commercePrimary, commerceSecondary, commerceTextLink } from "@/components/commerce/CommerceReview";

const PENDING_CHECKOUT_KEY = "bazzaro-checkout-pending-v1";
export function CheckoutPageView({catalogue=[]}:{catalogue?:CommerceProduct[]}) {
  const {cart,cartCount}=useStore();
  const {isLoggedIn,profileStatus}=useAuth();
  const [needsReview,setNeedsReview]=useState(false);
  useEffect(()=>{
    try { setNeedsReview(Boolean(window.sessionStorage.getItem(PENDING_CHECKOUT_KEY))); } catch {}
  },[]);
  const review=reviewCart(cart,catalogue);
  // Fail closed. Do not collect recipient PII, invoke legacy checkout, or open
  // a payment provider until the isolated auth/order/UI contract is verified.
  return <div className="mx-auto max-w-[1140px] px-4 sm:px-7 py-8 sm:py-12">
    {!cart.length?<CommerceEmpty reference={needsReview}/>:<>
      <CommerceHeading title="Checkout" subtitle="Ordering is temporarily paused. Review your saved bag and estimated total." back="/cart/" backLabel="Back to your bag"/>
      <div className="grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-start gap-8 lg:gap-14">
        <section className="min-w-0 space-y-8 order-2 lg:order-1">
          <div className="bg-surface border border-line p-5 sm:p-8">
            <div className="flex gap-3 items-center"><Lock size={22} strokeWidth={1.6} aria-hidden className="text-brand-cocoa"/><h2 className="font-semibold text-lg sm:text-xl">Checkout temporarily unavailable</h2></div>
            <p className="text-sm mt-3 text-muted leading-relaxed" role="status">
              {needsReview?"A previous checkout attempt needs confirmation. Check your order history or contact support before trying again.":"We’re verifying checkout and payment security. Your bag is saved. No payment or order can be submitted right now."}
            </p>
            {needsReview&&<Link href="/account/orders/" className={commerceSecondary+" w-full mt-5"}>Check my orders</Link>}
            <div className="border-t border-line mt-6 pt-5 flex flex-wrap gap-3 items-start">
              <UserCheck size={20} aria-hidden className="text-brand-cocoa shrink-0"/>
              <div className="flex-1 min-w-[150px]">
                <p className="text-sm font-semibold">Customer account</p>
                <p className="text-xs leading-relaxed text-muted mt-1">{isLoggedIn?(profileStatus==="ready"?"Your verified account is available.":"Signed in; saved account details are not yet available."):"Sign in to manage your saved account or view your orders. A verified account will be required for checkout."}</p>
              </div>
              <Link href="/account/" className={commerceTextLink}>{isLoggedIn?"Manage account":"Sign in"}</Link>
            </div>
            <div className="border-t border-line mt-5 pt-5">
              <p className="font-semibold text-sm">Payment methods (when available)</p>
              <p className="text-xs leading-relaxed text-muted mt-1">Cash on delivery and Razorpay will be offered only after verification. No guest or prepaid order can be submitted here. We do not collect card or UPI details on this page.</p>
            </div>
            <button type="button" className={commercePrimary+" w-full mt-5"} disabled><Lock size={15} aria-hidden/>Checkout unavailable</button>
          </div>
          <CommercePolicyLinks/>
        </section>
        <div className="min-w-0 space-y-5 order-1 lg:order-2">
          <div>
            <h2 className="font-semibold text-lg mb-3">Your bag · {cartCount} {cartCount===1?"item":"items"}</h2>
            <CartRows review={review}/>
            <Link href="/cart/" className={commerceTextLink}>Edit bag</Link>
          </div>
          <CommerceSummary review={review}><Link href="/shop/" className={commerceSecondary+" w-full"}>Continue shopping</Link></CommerceSummary>
        </div>
      </div>
    </>}
  </div>;
}
