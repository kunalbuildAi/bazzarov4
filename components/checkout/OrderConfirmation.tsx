"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckCircle2, Clock3, CircleAlert, Package, ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { fetchWordPressOrders } from "@/lib/wordpress";
import type { CandidateOrder } from "@/lib/oracleCheckout";
import { receiptOrderId, receiptState, formatCommercePrice as formatPrice } from "@/lib/commerceReview";
import { CommerceHeading, commercePrimary, commerceSecondary, commerceTextLink } from "@/components/commerce/CommerceReview";

// A URL, local receipt, or browser callback cannot prove a paid/placed order.
// Only the validated authenticated server history is authoritative.
export function OrderConfirmation(_props:{orderId?:string}) {
 const {isLoggedIn,identityKey}=useAuth();
 const [orderId,setOrderId]=useState<number|null>(null);
 const [result,setResult]=useState<{uid:string;id:number;order:CandidateOrder|null}|null>(null);
 useEffect(()=>{setOrderId(receiptOrderId(new URLSearchParams(location.search).get("orderId")));},[]);
 useEffect(()=>{
   setResult(null);
   if(!isLoggedIn||!identityKey||orderId===null)return;
   let active=true;
   fetchWordPressOrders(identityKey).then(orders=>{
     if(active)setResult({uid:identityKey,id:orderId,order:orders?.find(o=>o.orderId===orderId)??null});
   }).catch(()=>{if(active)setResult({uid:identityKey,id:orderId,order:null});});
   return()=>{active=false;};
 },[isLoggedIn,identityKey,orderId]);
 const order=isLoggedIn&&result&&identityKey===result.uid&&orderId===result.id?result.order:null;
 const loading=isLoggedIn&&orderId!==null&&!result;
 const state=order?receiptState(order):null;
 const confirmed=state==="paid"||state==="cod";
 return <div className="mx-auto max-w-[960px] px-4 sm:px-7 py-8 sm:py-12">
  <CommerceHeading title={confirmed?"Thank you for your order":"Order status"} back="/shop/" backLabel="Continue shopping"/>
  <div className={order?"grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] gap-7 items-start":"max-w-[660px]"}>
   <section className="border border-line bg-surface p-5 sm:p-8 space-y-5" aria-live="polite">
    <div className="flex gap-3 items-start">
      {confirmed?<CheckCircle2 size={30} strokeWidth={1.6} className="text-success shrink-0" aria-hidden/>:loading?<Clock3 size={28} className="text-brand-cocoa shrink-0" aria-hidden/>:<CircleAlert size={28} strokeWidth={1.6} className="text-brand-cocoa shrink-0" aria-hidden/>}
      <div>
        <h2 className="text-lg font-semibold">{state==="paid"?"Payment verified":state==="cod"?"Order received":state==="closed"?"Order status updated":state==="review"?"Order requires review":loading?"Checking order status":"Order status not verified here"}</h2>
        {order?<p className="mt-1 text-sm text-muted break-words">Order #{order.orderNumber} · {order.status.replace(/-/g," ")} · Payment {order.paymentStatus}</p>:null}
      </div>
    </div>
    <p className="text-sm text-muted leading-relaxed">{state==="paid"?"The server confirmed your payment. You can check order history for the latest updates.":state==="cod"?"Your cash-on-delivery order is recorded. Check order history for the latest updates and payment status.":state==="closed"?"Check your authenticated order history or contact support before taking further action.":state==="review"?"Your order is not yet confirmed for fulfilment. Check order history or contact support before attempting payment again.":loading?"Checking your authenticated order history. Do not retry a payment while its status is unknown.":"We cannot confirm an order from this page alone. If you recently submitted an order, check your authenticated order history or contact support before trying again."}</p>
    <div className="border-t border-line pt-4 space-y-3">
      <div className="flex gap-3 items-start"><Package size={20} aria-hidden className="text-brand-cocoa shrink-0"/><div><h3 className="font-semibold text-sm">What happens next?</h3><p className="text-xs text-muted leading-relaxed mt-1">{confirmed?"View the latest order status in your account. Contact support with your reference if you need help.":"Wait for a verified order status before placing another order. Your previous attempt may need reconciliation."}</p></div></div>
      <Link href="/account/orders/" className={commercePrimary+" w-full"}>My orders <ArrowRight size={16} aria-hidden/></Link>
      <Link href="/contact/" className={commerceSecondary+" w-full"}>Contact support</Link>
    </div>
   </section>
   {order&&<aside className="bg-surface border border-line p-5 sm:p-7 space-y-4">
     <h2 className="text-lg font-semibold">Order details</h2>
     <ul className="divide-y divide-line">{order.items.map((item,i)=><li key={i} className="py-3 flex justify-between gap-3 text-sm"><div className="min-w-0"><p className="font-medium break-words">{item.name}</p><p className="text-xs text-muted">Quantity {item.quantity}</p></div><span className="shrink-0 tabular-nums">{formatPrice(item.totalPaise/100)}</span></li>)}</ul>
     <div className="border-t border-line pt-4 flex justify-between gap-3 items-baseline"><span className="font-semibold text-sm">Verified order total</span><span className="font-semibold text-xl">{formatPrice(order.totalPaise/100)}</span></div>
     <p className="text-xs text-muted">Method: {order.paymentMethod==="cod"?"Cash on delivery":"Razorpay"}. Payment {order.paymentStatus}.</p>
   </aside>}
  </div>
  <div className="mt-7 flex flex-wrap gap-5"><Link href="/shipping/" className={commerceTextLink}>Delivery and exchanges</Link><Link href="/guides/" className={commerceTextLink}>Explore our guides</Link></div>
 </div>;
}
