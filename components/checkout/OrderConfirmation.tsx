"use client";
import Link from "next/link";

// A URL, a local receipt, or a browser callback cannot prove a paid/placed order.
// The authenticated order history is authoritative once isolated staging passes.
export function OrderConfirmation(_props:{orderId?:string}){
  return <div className="bg-surface rounded-brand p-8 sm:p-12 text-center border border-line shadow-card max-w-md mx-auto my-12">
    <h1 className="font-serif text-2xl text-ink">Order status not verified here</h1>
    <p className="text-sm text-muted mt-3">We cannot verify a new order from this page. If you recently submitted an order, check your authenticated order history or contact support before trying again.</p>
    <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
      <Link href="/account/orders/" className="underline">My orders</Link>
      <Link href="/contact/" className="underline">Contact support</Link>
    </div>
  </div>;
}
