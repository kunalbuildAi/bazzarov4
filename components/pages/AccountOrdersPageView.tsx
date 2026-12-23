"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/format";
import { AccountLayoutView } from "@/components/layout/AccountLayoutView";
import { OtpLoginView } from "@/components/auth/OtpLoginView";
import { useAuth } from "@/lib/auth";
import { fetchWordPressOrders } from "@/lib/wordpress";
import type { CandidateOrder } from "@/lib/oracleCheckout";

export function AccountOrdersPageView(){
  const {isLoggedIn,identityKey}=useAuth();
  const [result,setResult]=useState<{identityKey:string,list:CandidateOrder[]|null}|null>(null);
  const orders=result?.identityKey===identityKey?result.list:null;
  useEffect(()=>{
    setResult(null);
    if(!isLoggedIn||!identityKey)return;
    let active=true;
    fetchWordPressOrders(identityKey).then(list=>{if(active)setResult({identityKey,list});});
    return()=>{active=false;};
  },[isLoggedIn,identityKey]);
  if(!isLoggedIn)return <AccountLayoutView currentPath="/account/orders/"><div className="py-6 sm:py-10"><OtpLoginView/></div></AccountLayoutView>;
  return <AccountLayoutView currentPath="/account/orders/">
    <div className="space-y-6 max-w-3xl">
      <div className="flex justify-between items-center pb-4 border-b border-line"><h2 className="font-serif text-2xl sm:text-3xl">My Orders</h2>
        <span className="text-xs text-muted">{orders===null?"Order history unavailable":`${orders.length} ${orders.length===1?"order":"orders"}`}</span>
      </div>
      {orders===null?<p role="status" className="text-sm text-muted">We could not verify your order history. Please contact <Link href="/contact/" className="underline">customer support</Link> with your order reference if you need help.</p>:
      orders.length===0?<div className="bg-surface rounded-brand p-10 border border-line text-center"><h3 className="font-serif text-xl">No orders recorded</h3><Link href="/shop/" className="underline text-sm">Explore the collection</Link></div>:
      orders.map(order=><article key={order.orderId} className="bg-surface rounded-brand p-6 border border-line space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-line">
          <div><span className="font-semibold">Order #{order.orderNumber}</span><p className="text-sm text-muted capitalize">{order.status.replace(/-/g," ")} · Payment {order.paymentStatus}</p></div>
          <div className="text-right"><span className="text-xs text-muted">Order total</span><p className="font-serif text-xl">{formatPrice(order.totalPaise/100,"INR")}</p></div>
        </div>
        <ul className="divide-y divide-line">
          {order.items.map((item,index)=><li key={index} className="py-3 flex justify-between gap-3 text-sm"><span>{item.name} · Qty {item.quantity}</span><span>{formatPrice(item.totalPaise/100,"INR")}</span></li>)}
        </ul>
        <p className="text-xs text-muted">Payment method: {order.paymentMethod==="cod"?"Cash on delivery":"Razorpay"}. Contact support for tracking details.</p>
        <Link href="/contact/" className="text-xs underline">Customer support</Link>
      </article>)}
    </div>
  </AccountLayoutView>;
}
