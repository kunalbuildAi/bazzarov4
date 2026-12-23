/** Exact isolated Oracle candidate v2 commerce contract. Not a production API.
 * No active checkout connects this adapter until trusted catalogue IDs, TLS,
 * Firebase and Razorpay test-mode end-to-end verification are available.
 */
export type CandidateAuth={origin:unknown;stageReady:boolean;uid:string;token:string};
export type CandidateAddress={fullName:string;phone:string;addressLine1:string;addressLine2:string;city:string;state:string;postalCode:string;isDefault:boolean};
export type CandidateOrderInput={idempotencyKey:string;items:Array<{productId:number;quantity:number}>;address:CandidateAddress;paymentMethod:"cod"|"razorpay";expectedTotalPaise:number};
const statuses=["pending","on-hold","processing","completed","cancelled","refunded","failed","checkout-draft"] as const;
export type CandidateOrder={
  orderId:number;orderNumber:string;status:typeof statuses[number];paymentMethod:"cod"|"razorpay";paymentStatus:"paid"|"unpaid";
  totalPaise:number;currency:"INR";items:Array<{name:string;quantity:number;totalPaise:number}>;providerOrderId:string|null;
};
function object(x:unknown):Record<string,unknown>|null{return x&&typeof x==="object"&&!Array.isArray(x)?x as Record<string,unknown>:null;}
function exact(r:Record<string,unknown>,keys:string[]):boolean{return Object.keys(r).length===keys.length&&keys.every(k=>Object.hasOwn(r,k));}
function text(x:unknown,max:number,required=true):string|null {
  return typeof x==="string"&&x.length<=max&&(!required||!!x.trim())&&!/[\u0000-\u001f\u007f]/.test(x)?x.trim():null;
}
function positive(x:unknown):x is number {return typeof x==="number"&&Number.isSafeInteger(x)&&x>0;}
function paise(x:unknown):x is number {return typeof x==="number"&&Number.isSafeInteger(x)&&x>=0;}
function quantity(x:unknown):x is number{return positive(x)&&x<=10;}
function opaque(x:unknown,prefix:string):x is string{return typeof x==="string"&&x.length<=128&&new RegExp("^"+prefix+"[A-Za-z0-9_-]+$").test(x);}
export function candidateOrigin(raw:unknown):string|null{
  try{if(typeof raw!=="string"||!raw)return null;const u=new URL(raw);return u.protocol==="https:"&&!u.username&&!u.password&&u.pathname==="/"&&!u.search&&!u.hash?u.origin:null;}catch{return null;}
}
export function configuredOracleOrigin():string|null{
  return import.meta.env?.PUBLIC_ORACLE_V2_STAGE_READY==="true"?candidateOrigin(import.meta.env?.PUBLIC_ORACLE_V2_ORIGIN):null;
}
function validateOrderMetadata(raw:unknown):Omit<CandidateOrderInput,"items">|null{
  const r=object(raw);
  if(!r||!exact(r,["idempotencyKey","items","address","paymentMethod","expectedTotalPaise"])||typeof r.idempotencyKey!=="string"||! /^[A-Za-z0-9_-]{16,64}$/.test(r.idempotencyKey)||
    (r.paymentMethod!=="cod"&&r.paymentMethod!=="razorpay")||!positive(r.expectedTotalPaise))return null;
  const a=object(r.address);
  if(!a||!exact(a,["fullName","phone","addressLine1","addressLine2","city","state","postalCode","isDefault"]))return null;
  const fullName=text(a.fullName,100),addressLine1=text(a.addressLine1,180),addressLine2=text(a.addressLine2,180,false),city=text(a.city,80),state=text(a.state,80);
  if(!fullName||!addressLine1||addressLine2===null||!city||!state||typeof a.phone!=="string"||!/^\+91[6-9]\d{9}$/.test(a.phone)||typeof a.postalCode!=="string"||! /^[1-9]\d{5}$/.test(a.postalCode)||typeof a.isDefault!=="boolean")return null;
  return {idempotencyKey:r.idempotencyKey,address:{fullName,phone:a.phone,addressLine1,addressLine2,city,state,postalCode:a.postalCode,isDefault:a.isDefault},paymentMethod:r.paymentMethod,expectedTotalPaise:r.expectedTotalPaise};
}
export function validateCandidateOrderInput(raw:unknown):CandidateOrderInput|null{
  const r=object(raw),metadata=validateOrderMetadata(raw);
  if(!r||!metadata||!Array.isArray(r.items)||r.items.length===0||r.items.length>100)return null;
  const ids=new Set<number>();const items:CandidateOrderInput["items"]=[];
  for(const rawItem of r.items){const i=object(rawItem);if(!i||!exact(i,["productId","quantity"])||!positive(i.productId)||!quantity(i.quantity)||ids.has(i.productId))return null;ids.add(i.productId);items.push({productId:i.productId,quantity:i.quantity});}
  return {...metadata,items};
}
export function validateCandidateOrder(raw:unknown):CandidateOrder|null{
  const r=object(raw);
  if(!r||!positive(r.orderId)||typeof r.orderNumber!=="string"||!text(r.orderNumber,128)||!statuses.includes(r.status as typeof statuses[number])||
    (r.paymentMethod!=="cod"&&r.paymentMethod!=="razorpay")||(r.paymentStatus!=="paid"&&r.paymentStatus!=="unpaid")||!paise(r.totalPaise)||r.currency!=="INR"||
    !Array.isArray(r.items)||r.items.length===0||r.items.length>100||!(r.providerOrderId===null||opaque(r.providerOrderId,"order_")))return null;
  const items:CandidateOrder["items"]=[];
  for(const rawItem of r.items){const i=object(rawItem);if(!i||!text(i.name,240)||!quantity(i.quantity)||!paise(i.totalPaise))return null;items.push({name:text(i.name,240)!,quantity:i.quantity,totalPaise:i.totalPaise});}
  if(r.paymentMethod==="cod"&&r.providerOrderId!==null)return null;
  if(r.paymentStatus==="paid"&&r.paymentMethod==="razorpay"&&!r.providerOrderId)return null;
  return {orderId:r.orderId,orderNumber:r.orderNumber,status:r.status as typeof statuses[number],paymentMethod:r.paymentMethod,paymentStatus:r.paymentStatus,totalPaise:r.totalPaise,currency:"INR",items,providerOrderId:r.providerOrderId as string|null};
}
export function validateCandidateOrders(value:unknown):CandidateOrder[]|null{
  const r=object(value);
  if(!r||!Array.isArray(r.orders)||r.orders.length>500)return null;
  const ids=new Set<number>();const result:CandidateOrder[]=[];
  for(const raw of r.orders){const order=validateCandidateOrder(raw);if(!order||ids.has(order.orderId))return null;ids.add(order.orderId);result.push(order);}
  return result;
}
async function request(auth:CandidateAuth,path:"/orders"|"/orders/verify-payment"|"/catalogue/checkout-map",method:"GET"|"POST",body?:object):Promise<unknown|null>{
  const origin=candidateOrigin(auth.origin);
  if(auth.stageReady!==true||!origin||typeof auth.uid!=="string"||!auth.uid.trim()||typeof auth.token!=="string"||!auth.token||/\s/.test(auth.token))return null;
  try {
    const r=await fetch(origin+"/wp-json/bazzaro/v2"+path,{method,credentials:"omit",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(15000),
      headers:{Authorization:"Bearer "+auth.token,...(body?{"Content-Type":"application/json"}:{})},...(body?{body:JSON.stringify(body)}:{})});
    return r.ok?await r.json():null;
  }catch{return null;}
}
// Caller must obtain the token from the current verified Firebase user and
// check that identity before and after any request. Never automatic retry.
export async function readCandidateOrders(auth:CandidateAuth):Promise<CandidateOrder[]|null>{
  return validateCandidateOrders(await request(auth,"/orders","GET"));
}
export type CreationReview = {kind:"unconfirmed"}|{kind:"review";order:CandidateOrder}|{kind:"confirmed-cod";order:CandidateOrder}|{kind:"pending-payment";order:CandidateOrder};
export type CheckoutMapping = {slug:string;productId:number;size:string;color:string};
type CatalogueMap={products:CheckoutMapping[];excludedCount:number};
function slug(x:unknown):x is string {return typeof x==="string"&&x.length<=200&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(x);}
function option(x:unknown):x is string {return typeof x==="string"&&!!text(x,160)&&x===x.trim();}
export function validateCheckoutMap(value:unknown):CatalogueMap|null{
  const r=object(value);
  if(!r||!exact(r,["products","excludedCount"])||!Array.isArray(r.products)||r.products.length>10000||!paise(r.excludedCount))return null;
  const slugs=new Set<string>(),ids=new Set<number>();const products:CheckoutMapping[]=[];
  for(const raw of r.products){
    const i=object(raw);
    if(!i||!exact(i,["slug","productId","size","color"])||!slug(i.slug)||!positive(i.productId)||!option(i.size)||!option(i.color)||slugs.has(i.slug)||ids.has(i.productId))return null;
    slugs.add(i.slug);ids.add(i.productId);products.push({slug:i.slug,productId:i.productId,size:i.size,color:i.color});
  }
  return {products,excludedCount:r.excludedCount};
}
export async function readCheckoutMapping(auth:CandidateAuth):Promise<CatalogueMap|null>{
  // Single fixed read-only trusted-origin route, no client-supplied IDs or URL.
  return validateCheckoutMap(await request(auth,"/catalogue/checkout-map","GET"));
}
type Selection={slug:string;size:string;color:string;quantity:number};
// Never accept a raw numeric Woo ID from shopping bag/localStorage/UI.
// Resolve exact slug and case-sensitive size/color against a fresh verified
// staging map, reject ambiguity, and require the backend's quote precondition.
export async function createCandidateOrder(auth:CandidateAuth,inputValue:unknown,expectedItems:Array<{name:string;quantity:number}>):Promise<CreationReview>{
  const r=object(inputValue);
  if(!r||!exact(r,["idempotencyKey","items","address","paymentMethod","expectedTotalPaise"])||!Array.isArray(r.items)||r.items.length===0||r.items.length>100)return {kind:"unconfirmed"};
  const selections:Selection[]=[];const slugs=new Set<string>();
  for(const raw of r.items){
    const i=object(raw);
    if(!i||!exact(i,["slug","size","color","quantity"])||!slug(i.slug)||!option(i.size)||!option(i.color)||!quantity(i.quantity)||slugs.has(i.slug))return {kind:"unconfirmed"};
    slugs.add(i.slug);selections.push({slug:i.slug,size:i.size,color:i.color,quantity:i.quantity});
  }
  // Validate address, payment method, key and expected total before network.
  const preflight=validateOrderMetadata(r);
  if(!preflight||!Array.isArray(expectedItems)||expectedItems.length!==selections.length||
    expectedItems.some(x=>!x||!text(x.name,240)||!quantity(x.quantity))||
    expectedItems.reduce((n,i)=>n+i.quantity,0)!==selections.reduce((n,i)=>n+i.quantity,0))return {kind:"unconfirmed"};
  const mapping=await readCheckoutMapping(auth);
  if(!mapping)return {kind:"unconfirmed"};
  const items:CandidateOrderInput["items"]=[];
  for(const selection of selections){
    const match=mapping.products.find(x=>x.slug===selection.slug);
    if(!match||match.size!==selection.size||match.color!==selection.color)return {kind:"unconfirmed"};
    items.push({productId:match.productId,quantity:selection.quantity});
  }
  const input=validateCandidateOrderInput({...preflight,items});
  if(!input)return {kind:"unconfirmed"};
  const itemCompare=(items:Array<{name:string;quantity:number}>)=>items.map(i=>JSON.stringify([i.name,i.quantity])).sort().join("\n");
  const raw=object(await request(auth,"/orders","POST",input));
  const order=validateCandidateOrder(raw?.order);
  if(!order)return {kind:"unconfirmed"};
  // Server must reject changed quotes before creating orders. A mismatched
  // response still requires reconciliation; never pay/retry automatically.
  if(order.paymentMethod!==input.paymentMethod||order.paymentStatus!=="unpaid"||order.totalPaise!==input.expectedTotalPaise||
    itemCompare(order.items)!==itemCompare(expectedItems))return {kind:"review",order};
  if(input.paymentMethod==="cod"&&order.status==="on-hold"&&!order.providerOrderId)return {kind:"confirmed-cod",order};
  if(input.paymentMethod==="razorpay"&&order.status==="pending"&&order.providerOrderId)return {kind:"pending-payment",order};
  return {kind:"review",order};
}
export async function verifyCandidatePayment(auth:CandidateAuth,pending:CandidateOrder,proofValue:unknown):Promise<CandidateOrder|null>{
  // Browser proof is never a successful payment; only matching server verification is.
  const p=object(proofValue);
  if(!p||!exact(p,["orderId","razorpayOrderId","razorpayPaymentId","razorpaySignature"])||!positive(p.orderId)||p.orderId!==pending.orderId||
    pending.paymentMethod!=="razorpay"||pending.paymentStatus!=="unpaid"||pending.status!=="pending"||
    !opaque(p.razorpayOrderId,"order_")||p.razorpayOrderId!==pending.providerOrderId||!opaque(p.razorpayPaymentId,"pay_")||
    typeof p.razorpaySignature!=="string"||! /^[0-9a-f]{64}$/i.test(p.razorpaySignature))return null;
  const raw=object(await request(auth,"/orders/verify-payment","POST",p));
  const verified=validateCandidateOrder(raw?.order);
  return verified&&verified.orderId===pending.orderId&&verified.providerOrderId===pending.providerOrderId&&verified.totalPaise===pending.totalPaise&&
    verified.paymentMethod==="razorpay"&&verified.paymentStatus==="paid"&&["processing","completed"].includes(verified.status)?verified:null;
}
