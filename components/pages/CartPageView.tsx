import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { useStore } from "@/lib/store";
import { complementaryProducts, reviewCart, formatCommercePrice, type CommerceProduct } from "@/lib/commerceReview";
import { CartRows, CommerceEmpty, CommerceHeading, CommercePolicyLinks, CommerceSummary, DeliveryProgress, PairingSuggestions, commercePrimary, commerceTextLink } from "@/components/commerce/CommerceReview";
export function CartPageView({catalogue}:{catalogue:CommerceProduct[]}){
 const {cart,cartCount,setQty,removeFromCart}=useStore();
 const review=reviewCart(cart,catalogue);
 return <div className="mx-auto max-w-[1140px] px-4 sm:px-7 py-8 sm:py-12">
  {!cart.length?<CommerceEmpty/>:<>
    <CommerceHeading title="Your bag" subtitle={`${cartCount} ${cartCount===1?"item":"items"} in your bag. Review your selection and estimated total.`}/>
    <div className="grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-start gap-8 lg:gap-14">
      <section aria-label="Bag items" className="min-w-0">
        {review.quote&&<DeliveryProgress subtotal={review.quote.subtotal}/>}
        <div className="mt-5"><CartRows review={review} setQty={setQty} remove={removeFromCart}/></div>
      </section>
      <div className="min-w-0 lg:sticky lg:top-6 space-y-6">
        <CommerceSummary review={review}>
          <div className="text-sm bg-canvas border-l-2 border-brand-cocoa pl-3 py-2 leading-relaxed" role="status">
            <p className="font-semibold flex items-center gap-2"><Lock size={15} aria-hidden/> Checkout temporarily unavailable</p>
            <p className="text-muted text-xs mt-1">Your bag is saved. No payment or order can be submitted right now.</p>
          </div>
          <Link href="/checkout/" className={commercePrimary+" w-full"}>Review checkout <ArrowRight size={17} aria-hidden/></Link>
          <Link href="/shop/" className={commerceTextLink+" justify-center w-full"}>Continue shopping</Link>
        </CommerceSummary>
        <CommercePolicyLinks/>
      </div>
    </div>
    <div className="lg:max-w-[58%]"><PairingSuggestions products={complementaryProducts(catalogue,cart)}/></div>
    {review.quote&&<div className="fixed inset-x-0 bottom-0 z-30 bg-surface border-t border-line px-4 py-3 lg:hidden shadow-[0_-4px_16px_rgba(26,23,20,0.06)]">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0"><p className="text-xs text-muted">Estimated total</p><p className="font-semibold text-xl tracking-tight tabular-nums" aria-live="polite">{formatCommercePrice(review.quote.total)}</p></div>
        <Link href="/checkout/" aria-label="Review checkout from mobile bag summary" className={commercePrimary+" shrink-0"}>Review checkout <ArrowRight size={17} aria-hidden/></Link>
      </div>
      <p className="text-xs text-muted mt-1">Checkout is paused. No payment can be made.</p>
    </div>}
    {review.quote&&<div aria-hidden="true" className="h-28 lg:hidden"/>}
  </>}
 </div>
}
