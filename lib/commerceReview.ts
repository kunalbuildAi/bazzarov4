// Display-only review helpers. The trusted checkout server must recalculate all
// product prices, inventory, fulfilment and payment eligibility before writing an order.
import { checkoutQuote, FREE_SHIPPING_ABOVE } from "./checkoutPolicy.ts";
import type { CartItem } from "./store";
import type { CandidateOrder } from "./oracleCheckout";

export type CommerceProduct = {
  slug: string; name: string; price: number; currency: string;
  sizes: string[]; colors: string[]; image: string | null; stock?: number; categorySlug: string;
};
const validAmount = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value) && value > 0 &&
  Number.isSafeInteger(Math.round(value * 100)) && value <= 10000000;
const validQty = (item: CartItem) => Number.isSafeInteger(item.qty) && item.qty > 0 && item.qty <= 99;
export function formatCommercePrice(amount: number) {
  return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",
    minimumFractionDigits:Number.isInteger(amount)?0:2,maximumFractionDigits:2}).format(amount);
}
export function savedCartQuote(items: CartItem[]) {
  if (!items.length) return checkoutQuote(0,false);
  if (items.some(item => item.currency !== "INR" || !validAmount(item.price) || !validQty(item))) return null;
  const paise=items.reduce((total,item)=>total+Math.round(item.price*100)*item.qty,0);
  if(!Number.isSafeInteger(paise)) return null;
  return checkoutQuote(paise/100,true);
}
export function deliveryProgress(subtotal: number) {
  // Free strictly above the threshold, not at exactly ₹999.
  const minimumPaise = FREE_SHIPPING_ABOVE*100+1;
  const paise = Math.max(0,Math.round(subtotal*100));
  return { qualified:paise>=minimumPaise, remaining:Math.max(0,minimumPaise-paise)/100,
    percent:Math.min(100,paise/minimumPaise*100) };
}
export function reviewCart(items: CartItem[], catalogue: CommerceProduct[]) {
  const bySlug = new Map(catalogue.map(p=>[p.slug,p]));
  const counts = new Map<string,number>();
  for(const item of items) counts.set(item.productSlug,(counts.get(item.productSlug)??0)+1);
  const lines = items.map(item=>{
    const product=bySlug.get(item.productSlug);
    let issue: string | null=null;
    if(!product) issue="This item is no longer listed. Remove it before checkout.";
    else if(!validQty(item)||item.qty>10||counts.get(item.productSlug)!>1) issue="Review quantity or duplicate options. A maximum of 10 per item is supported.";
    else if(item.currency!=="INR"||product.currency!=="INR"||!validAmount(item.price)||!validAmount(product.price)) issue="Price needs review. Remove and re-add this item.";
    else if(!product.sizes.includes(item.size??"")||!product.colors.includes(item.color??"")) issue="Selected options need review. Remove and re-add this item.";
    else if(Math.round(item.price*100)!==Math.round(product.price*100)) issue="The catalogue price has changed. Remove and re-add this item.";
    else if(typeof product.stock==="number" && product.stock<item.qty) issue="The saved quantity is currently unavailable. Reduce it or remove the item.";
    return {item,product,issue};
  });
  const quote = lines.every(line=>!line.issue) ? savedCartQuote(items) : null;
  return {lines,quote,prepaid:quote&&items.length?checkoutQuote(quote.subtotal,true,"online"):null};
}
/** Curated adjacent category, not fake popularity, sales or personalization. */
export function complementaryProducts(catalogue: CommerceProduct[], cart: CartItem[]) {
  if(!cart.length)return [];
  const existing=new Set(cart.map(item=>item.productSlug));
  const presentCategories=new Set(catalogue.filter(p=>existing.has(p.slug)).map(p=>p.categorySlug));
  const eligible=catalogue.filter(p=>!existing.has(p.slug)&&p.currency==="INR"&&validAmount(p.price)&&Boolean(p.image)&&
    typeof p.stock==="number"&&Number.isFinite(p.stock)&&p.stock>0);
  return [...eligible.filter(p=>!presentCategories.has(p.categorySlug)),...eligible.filter(p=>presentCategories.has(p.categorySlug))].slice(0,2);
}
/** Query parameter is only a selector; the authenticated response is authority. */
export function receiptOrderId(raw: string | null): number | null {
  if(raw===null||!/^[1-9]\d{0,14}$/.test(raw))return null;
  const id=Number(raw);return Number.isSafeInteger(id)?id:null;
}
export function receiptState(order: CandidateOrder) {
  if (["cancelled","failed","refunded","checkout-draft"].includes(order.status)) return "closed" as const;
  if(order.paymentMethod==="razorpay"){
    return order.paymentStatus==="paid"&&!!order.providerOrderId&&["processing","completed"].includes(order.status) ? "paid" as const : "review" as const;
  }
  if(order.paymentMethod==="cod"&&!order.providerOrderId&&["on-hold","processing","completed"].includes(order.status))return "cod" as const;
  return "review" as const;
}
