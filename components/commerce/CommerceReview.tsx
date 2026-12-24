import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Minus, Plus, Truck, RotateCcw, MessageCircle, ShoppingBag } from "lucide-react";
import { deliveryProgress, reviewCart, formatCommercePrice as formatPrice, type CommerceProduct } from "@/lib/commerceReview";
import type { CartItem } from "@/lib/store";
import type { ReactNode } from "react";

export const commercePrimary = "inline-flex min-h-12 items-center justify-center gap-2 border border-ink bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-cocoa hover:border-brand-cocoa disabled:cursor-not-allowed disabled:bg-sand disabled:border-line disabled:text-muted";
export const commerceSecondary = "inline-flex min-h-12 items-center justify-center gap-2 border border-ink px-5 py-3 text-sm font-semibold transition-colors hover:bg-sand";
export const commerceTextLink = "inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4 hover:text-brand-cocoa";

export function CommerceHeading({title,subtitle,back="/shop/",backLabel="Continue shopping"}:{title:string;subtitle?:string;back?:string;backLabel?:string}){
  return <header className="mb-7 sm:mb-10">
    <Link href={back} className={commerceTextLink}><ArrowLeft aria-hidden size={17}/>{backLabel}</Link>
    <h1 className="mt-2 text-[clamp(2.2rem,5vw,3.4rem)] tracking-tight leading-[1.05] font-semibold">{title}</h1>
    {subtitle&&<p className="mt-3 leading-relaxed text-muted text-sm sm:text-base max-w-2xl">{subtitle}</p>}
  </header>;
}
export function CommerceEmpty({title="Your bag is empty",reference=false}:{title?:string;reference?:boolean}){
 return <div className="max-w-lg border-y border-line py-12 sm:py-16 text-center mx-auto">
  <ShoppingBag size={34} strokeWidth={1.3} aria-hidden className="mx-auto text-brand-cocoa"/>
  <h1 className="mt-5 text-3xl font-semibold tracking-tight">{title}</h1>
  <p className="mt-3 text-sm text-muted leading-relaxed">{reference?"If you attempted checkout, review your order history before trying again.":"Explore the collection and save something you love."}</p>
  <Link href={reference?"/account/orders/":"/shop/"} className={commercePrimary+" mt-6"}>{reference?"My orders":"Explore the collection"}<ArrowRight size={16} aria-hidden/></Link>
 </div>
}
export function DeliveryProgress({subtotal,compact=false}:{subtotal:number;compact?:boolean}){
 const p=deliveryProgress(subtotal);
 return <div className={compact?"space-y-2":"bg-sand/50 py-4 px-4 sm:px-5 space-y-2 border border-line"} aria-live="polite">
   <div className="flex gap-2 items-center text-sm font-semibold">
     {p.qualified?<Check className="text-success" size={17} aria-hidden/>:<Truck size={18} aria-hidden className="text-brand-cocoa"/>}
     <span>{p.qualified?"Your bag qualifies for free delivery":`Add ${formatPrice(p.remaining)} to qualify for free delivery`}</span>
   </div>
   <div role="progressbar" aria-label="Free-delivery threshold" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.floor(p.percent)} className="h-1.5 bg-line overflow-hidden">
     <div style={{width:p.percent+"%"}} className="h-full bg-brand-cocoa"/>
   </div>
   {!p.qualified&&<p className="text-xs text-muted">Free delivery above ₹999; ₹99 otherwise.</p>}
 </div>
}
export function CommercePolicyLinks({compact=false}:{compact?:boolean}){
 return <div className={compact?"space-y-2 text-xs":"space-y-3 text-sm"}>
   <div className="flex items-start gap-3"><Truck size={19} aria-hidden className="shrink-0 text-brand-cocoa"/><div><p className="font-semibold">Delivery in India</p><p className="text-muted leading-relaxed">Free above ₹999; ₹99 otherwise.</p></div></div>
   <div className="flex items-start gap-3"><RotateCcw size={19} aria-hidden className="shrink-0 text-brand-cocoa"/><div><p className="font-semibold">7-day exchange or store credit</p><Link href="/shipping/" className="underline text-muted underline-offset-2">Eligibility and policy</Link></div></div>
   <div className="flex items-start gap-3"><MessageCircle size={19} aria-hidden className="shrink-0 text-brand-cocoa"/><div><p className="font-semibold">Questions about your bag?</p><Link href="/contact/" className="underline text-muted underline-offset-2">Contact customer support</Link></div></div>
 </div>
}
export function CommerceSummary({review,children}:{review:ReturnType<typeof reviewCart>;children?:ReactNode}){
 const {quote,prepaid}=review;
 return <aside aria-label="Order summary" className="bg-surface border border-line p-5 sm:p-7 lg:sticky lg:top-6 space-y-5">
   <h2 className="text-lg font-semibold">Order summary</h2>
   {quote&&prepaid?<>
     <dl className="space-y-3 text-sm tabular-nums" aria-live="polite">
       <div className="flex justify-between gap-3"><dt>Bag subtotal</dt><dd>{formatPrice(quote.subtotal)}</dd></div>
       <div className="flex justify-between gap-3"><dt>Standard delivery</dt><dd>{quote.shippingCost===0?"Free":formatPrice(quote.shippingCost)}</dd></div>
       <div className="flex justify-between items-baseline gap-3 pt-4 border-t border-line"><dt className="font-semibold">Estimated total</dt><dd className="text-2xl font-semibold tracking-tight">{formatPrice(quote.total)}</dd></div>
     </dl>
     <p className="text-xs text-muted leading-relaxed">GST is included in product prices. Totals are estimates for your saved bag, not a verified order quote.</p>
     <div className="border border-line bg-canvas px-4 py-3 text-sm">
       <p className="font-semibold">5% off prepaid orders</p>
       <p className="mt-1 text-muted text-xs leading-relaxed">Estimated {formatPrice(prepaid.total)} with prepaid payment when checkout reopens (saving {formatPrice(prepaid.discount)}).</p>
     </div>
   </>:<p className="text-sm text-muted leading-relaxed">Review the highlighted items before a reliable estimate can be displayed.</p>}
   {children}
 </aside>
}
export function CartRows({review,setQty,remove}:{review:ReturnType<typeof reviewCart>;setQty?:(key:string,qty:number)=>void;remove?:(key:string)=>void}){
 return <ul className="divide-y divide-line border-y border-line">
  {review.lines.map(({item,product,issue})=>{
   const label=product?.name||item.name||"Saved item";
   const max=typeof product?.stock==="number"?Math.min(product.stock,10):10;
   return <li key={item.key} className="grid grid-cols-[78px_minmax(0,1fr)] sm:grid-cols-[104px_minmax(0,1fr)] items-start gap-3 sm:gap-5 py-5">
    {product?.image?<Link href={`/product/${product.slug}/`} aria-label={`View ${label}`} className="block bg-white border border-line aspect-[4/5] overflow-hidden"><img src={product.image} alt="" width={104} height={130} className="w-full h-full object-contain"/></Link>:<div aria-hidden className="aspect-[4/5] bg-sand border border-line flex items-center justify-center"><ShoppingBag size={25} strokeWidth={1}/></div>}
    <div className="min-w-0">
      <div className="flex items-start justify-between gap-3">
        {product?<Link href={`/product/${product.slug}/`} className="font-semibold text-sm sm:text-base hover:underline leading-snug">{label}</Link>:<p className="font-semibold text-sm sm:text-base">{label}</p>}
        {Number.isFinite(item.price)&&item.price>0&&Number.isFinite(item.qty)&&item.currency==="INR"&&<span className="shrink-0 font-semibold text-sm tabular-nums">{formatPrice(item.price*item.qty)}</span>}
      </div>
      <p className="text-xs text-muted mt-1.5 break-words">{[item.color,item.size].filter(Boolean).join(" · ")||"Saved selection"}</p>
      {setQty&&remove?<div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 items-center">
        <div className="flex items-center border border-line bg-surface" aria-label={`Quantity of ${label}`}>
          <button type="button" disabled={item.qty<=1} aria-label={`Decrease quantity of ${label}`} className="size-11 grid place-items-center hover:bg-sand disabled:opacity-40" onClick={()=>setQty(item.key,item.qty-1)}><Minus size={15} aria-hidden/></button>
          <span className="w-8 text-sm tabular-nums text-center" aria-live="polite">{item.qty}</span>
          <button type="button" disabled={item.qty>=max||!product} aria-label={`Increase quantity of ${label}`} className="size-11 grid place-items-center hover:bg-sand disabled:opacity-40" onClick={()=>setQty(item.key,item.qty+1)}><Plus size={15} aria-hidden/></button>
        </div>
        <button type="button" className="min-h-11 px-1 text-sm text-muted underline underline-offset-2 hover:text-error" onClick={()=>remove(item.key)} aria-label={`Remove ${label} from bag`}>Remove</button>
      </div>:<p className="mt-2 text-sm text-muted">Quantity {item.qty}</p>}
      {issue&&<p role="status" className="mt-3 border-l-2 border-error pl-2.5 text-xs font-medium text-error leading-relaxed">{issue}</p>}
    </div>
   </li>;
  })}
 </ul>
}
export function PairingSuggestions({products}:{products:CommerceProduct[]}){
 if(!products.length)return null;
 return <section aria-labelledby="pairings" className="pt-8 sm:pt-10">
  <h2 id="pairings" className="text-lg font-semibold">You may also like</h2>
  <p className="text-sm text-muted mt-2">Explore a complementary piece. Nothing is added to your bag automatically.</p>
  <div className="grid grid-cols-2 gap-3 sm:gap-5 mt-5">
   {products.map(p=><Link key={p.slug} href={`/product/${p.slug}/`} className="group block border border-line bg-surface">
    <img src={p.image!} width={320} height={320} alt="" loading="lazy" className="aspect-square w-full bg-white object-contain border-b border-line"/>
    <div className="p-3"><h3 className="text-sm font-semibold leading-snug group-hover:underline">{p.name}</h3><p className="text-sm text-muted mt-1">{formatPrice(p.price)}</p></div>
   </Link>)}
  </div>
 </section>
}
