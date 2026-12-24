import assert from "node:assert/strict";
import test from "node:test";
import { savedCartQuote, formatCommercePrice, deliveryProgress, reviewCart, complementaryProducts, receiptOrderId, receiptState } from "../lib/commerceReview.ts";
const product={slug:"corda",name:"Corda",price:999,currency:"INR",sizes:["One Size"],colors:["Gold-Tone"],stock:5,categorySlug:"jewellery",image:"/images/corda.webp"};
const item={key:"corda:One Size:Gold-Tone",productSlug:"corda",name:"Corda",price:999,currency:"INR",qty:1,size:"One Size",color:"Gold-Tone"};
test("saved cart at exact threshold has delivery and no phantom discount",()=>assert.deepEqual(savedCartQuote([item]),{subtotal:999,shippingCost:99,discount:0,total:1098}));
test("free strictly above ₹999, including paise boundary",()=>{
 assert.deepEqual(deliveryProgress(999),{qualified:false,remaining:.01,percent:99900/99901*100});
 assert.deepEqual(deliveryProgress(999.01),{qualified:true,remaining:0,percent:100});
 assert.equal(deliveryProgress(1200).qualified,true);
});
test("saved cart rejects invalid-currency, non-finite price, and invalid quantities",()=>{
 for(const bad of [{currency:"USD"},{price:NaN},{price:0},{qty:0},{qty:1.5}])assert.equal(savedCartQuote([{...item,...bad}]),null);
});
test("prepaid estimate is 5 percent off merchandise only",()=>{
 const r=reviewCart([item],[product]);assert.equal(r.quote.total,1098);assert.equal(r.prepaid.discount,49.95);assert.equal(r.prepaid.total,1048.05);
});
test("review blocks stale retired cart, altered price, wrong option, unavailable quantity and duplicates",()=>{
 for(const [items,catalogue] of [[[item],[]],[[{...item,price:1000}],[product]],[[{...item,color:"Wrong"}],[product]],[[{...item,qty:6}],[product]],[[{...item,qty:11}],[{...product,stock:12}]],[[item,{...item,key:"duplicate"}],[product]]]){
  const r=reviewCart(items,catalogue);assert.equal(r.quote,null);assert.ok(r.lines.some(line=>line.issue));
 }
});
test("unknown stock is not presented as confirmed; no automatic additions",()=>{
 const r=reviewCart([item],[{...product,stock:undefined}]);assert.equal(r.quote.total,1098);
});
test("suggestions exclude already selected, unknown/zero stock, missing images or invalid price",()=>{
 const catalogue=[product,{...product,slug:"other",categorySlug:"canvas"},{...product,slug:"earring",stock:3},{...product,slug:"zero",stock:0},{...product,slug:"unknown",stock:undefined},{...product,slug:"no-photo",image:null},{...product,slug:"invalid-price",price:NaN}];
 assert.deepEqual(complementaryProducts(catalogue,[item]).map(p=>p.slug),["other","earring"]);
});
test("order selectors reject forged URL or invalid identifiers",()=>{
 for(const input of [null,"","0","01","-1","order_123","123?foo=1","1e4","9007199254740992"])assert.equal(receiptOrderId(input),null);
 assert.equal(receiptOrderId("59"),59);
});
const online={orderId:59,orderNumber:"59",status:"processing",paymentMethod:"razorpay",paymentStatus:"paid",totalPaise:142500,currency:"INR",providerOrderId:"order_test",items:[]};
test("only captured authenticated online order can show paid confirmation",()=>{
 assert.equal(receiptState(online),"paid");
 for(const patch of [{paymentStatus:"unpaid"},{status:"pending"},{status:"on-hold"},{providerOrderId:null}])assert.equal(receiptState({...online,...patch}),"review");
 for(const status of ["failed","refunded","cancelled","checkout-draft"])assert.equal(receiptState({...online,status}),"closed");
});
test("on-hold COD confirms received, not paid; pending COD stays unconfirmed",()=>{
 const cod={...online,status:"on-hold",paymentMethod:"cod",paymentStatus:"unpaid",providerOrderId:null};
 assert.equal(receiptState(cod),"cod");
 assert.equal(receiptState({...cod,status:"pending"}),"review");
});

test("fractional estimates show full paise precision",()=>{assert.equal(formatCommercePrice(1850.6),"₹1,850.60");assert.equal(formatCommercePrice(999),"₹999");});
