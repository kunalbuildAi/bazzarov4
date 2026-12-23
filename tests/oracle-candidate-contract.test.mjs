import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validateCandidateOrderInput, validateCandidateOrder, validateCandidateOrders, configuredOracleOrigin, createCandidateOrder, readCandidateOrders, verifyCandidatePayment} from "../lib/oracleCheckout.ts";
import {provisionCustomerSession} from "../lib/customerProfile.ts";
import {beginHostedCheckout} from "../lib/checkoutGateway.ts";

const auth={origin:"https://staging.example.invalid",stageReady:true,uid:"synthetic-a",token:"synthetic.fixture.token"};
const address={fullName:"Synthetic Customer",phone:"+919876543210",addressLine1:"Synthetic Street",addressLine2:"",city:"Delhi",state:"Delhi",postalCode:"110001",isDefault:false};
const input={idempotencyKey:"fixture-key-123456789",items:[{productId:43,quantity:1}],address,paymentMethod:"cod"};
const order={orderId:1,orderNumber:"1",status:"on-hold",paymentMethod:"cod",paymentStatus:"unpaid",totalPaise:109800,currency:"INR",items:[{name:"Synthetic Tote",quantity:1,totalPaise:99900}],providerOrderId:null};
const expected=[{name:"Synthetic Tote",quantity:1}];
const pending={...order,status:"pending",paymentMethod:"razorpay",providerOrderId:"order_fixture"};
const proof={orderId:1,razorpayOrderId:"order_fixture",razorpayPaymentId:"pay_fixture",razorpaySignature:"a".repeat(64)};

test("candidate input accepts only exact numeric product IDs and address, no guest, ambiguous variants or out-of-band amounts",()=>{
  assert.deepEqual(validateCandidateOrderInput(input),input);
  for(const bad of [{...input,idempotencyKey:"short"},{...input,paymentMethod:"online"},{...input,expectedTotal:1098},
    {...input,items:[{productSlug:"slug",quantity:1}]},{...input,items:[{productId:43,quantity:11}]},
    {...input,items:[{productId:0,quantity:1}]},{...input,items:[{productId:43,quantity:1},{productId:43,quantity:2}]},
    {...input,items:[{productId:43,quantity:1,color:"gold"}]},{...input,address:{...address,postalCode:"123"}},{...input,address:{...address,email:"bad"}}])
    assert.equal(validateCandidateOrderInput(bad),null);
});
test("exact Woo status, integer paise, product line fields and provider ID must be valid",()=>{
  assert.equal(validateCandidateOrder(order)?.totalPaise,109800);
  for(const bad of [{...order,status:"delivered-fake"},{...order,totalPaise:1098.1},{...order,currency:"USD"},{...order,orderId:"1"},
    {...order,paymentStatus:"unexpected"},{...order,providerOrderId:"order_wrong"},{...order,items:[{name:"X",quantity:1,totalPaise:-1}]}])assert.equal(validateCandidateOrder(bad),null);
  for(const status of ["pending","on-hold","processing","completed","refunded","cancelled","failed"])assert.equal(validateCandidateOrder({...order,status})?.status,status);
  assert.equal(validateCandidateOrders({orders:[order,{...order}]}),null);
  assert.equal(validateCandidateOrders({orders:[]})?.length,0);
});
test("disabled stage, HTTP, missing auth or unverified catalogue preview cannot make any order request",async()=>{
  const original=globalThis.fetch;let called=0;globalThis.fetch=async()=>{called++;throw Error("unexpected");};
  try{
    assert.equal(configuredOracleOrigin(),null);
    for(const badAuth of [{...auth,stageReady:false},{...auth,origin:"http://example.invalid"},{...auth,token:""},{...auth,uid:""}]){
      assert.equal((await createCandidateOrder(badAuth,input,109800,expected)).kind,"unconfirmed");
      assert.equal(await readCandidateOrders(badAuth),null);
    }
    assert.equal((await createCandidateOrder(auth,input,109800,[])).kind,"unconfirmed");
    assert.equal(await verifyCandidatePayment({...auth,stageReady:false},pending,proof),null);
    await assert.rejects(beginHostedCheckout({},auth.origin,auth.origin,1098),/legacy checkout route retired/);
    assert.equal(called,0);
  }finally{globalThis.fetch=original;}
});
test("explicit session POST uses no body, bearer auth, fixed URL and validates exact identity",async()=>{
  const original=globalThis.fetch;
  const identity={uid:auth.uid,phone:address.phone};
  let payload={profile:{...identity,revision:"v1",fullName:"",email:"",memberSince:"",addresses:[]}};
  globalThis.fetch=async(url,opts)=>{
    assert.equal(url,auth.origin+"/wp-json/bazzaro/v2/customer/session");assert.equal(opts.method,"POST");assert.equal(opts.body,undefined);
    assert.equal(opts.headers.Authorization,"Bearer "+auth.token);assert.equal(opts.credentials,"omit");assert.equal(opts.redirect,"error");assert.equal(opts.cache,"no-store");
    return new Response(JSON.stringify(payload),{status:200});
  };
  try{
    assert.equal((await provisionCustomerSession(auth.origin,identity,auth.token))?.uid,identity.uid);
    payload={profile:{...payload.profile,uid:"synthetic-other"}};assert.equal(await provisionCustomerSession(auth.origin,identity,auth.token),null);
  }finally{globalThis.fetch=original;}
});
test("POST exact candidate body, same key on explicit replay, COD confirmation is unpaid and only after matching quote/items",async()=>{
  const original=globalThis.fetch;let out=order;const seen=[];
  globalThis.fetch=async(url,opts)=>{
    assert.equal(url,auth.origin+"/wp-json/bazzaro/v2/orders");assert.equal(opts.method,"POST");assert.equal(opts.headers.Authorization,"Bearer "+auth.token);
    assert.equal(opts.credentials,"omit");assert.equal(opts.redirect,"error");assert.equal(opts.cache,"no-store");
    seen.push(JSON.parse(opts.body));return new Response(JSON.stringify({order:out}),{status:200});
  };
  try{
    const a=await createCandidateOrder(auth,input,109800,expected);
    assert.equal(a.kind,"confirmed-cod");assert.equal(a.order.paymentStatus,"unpaid");
    const b=await createCandidateOrder(auth,input,109800,expected);assert.equal(b.order.orderId,a.order.orderId);
    assert.deepEqual(seen,[input,input]); // fixture reflects same explicit client key; real durability still untested.
    out={...order,totalPaise:109900};assert.equal((await createCandidateOrder(auth,input,109800,expected)).kind,"review");
    out={...order,items:[{...order.items[0],name:"Different"}]};assert.equal((await createCandidateOrder(auth,input,109800,expected)).kind,"review");
    out={...order,paymentStatus:"paid"};assert.equal((await createCandidateOrder(auth,input,109800,expected)).kind,"review");
    out={...order,status:"failed"};assert.equal((await createCandidateOrder(auth,input,109800,expected)).kind,"review");
  }finally{globalThis.fetch=original;}
});
test("Razorpay creation is pending only; verify accepts matching paid server response and rejects stale/mismatched/forged proof",async()=>{
  const original=globalThis.fetch;let out=pending;let calls=0;
  globalThis.fetch=async(url,opts)=>{
    calls++; if(url.endsWith("/verify-payment"))assert.deepEqual(JSON.parse(opts.body),proof);
    return new Response(JSON.stringify({order:out}),{status:200});
  };
  try{
    assert.equal((await createCandidateOrder(auth,{...input,paymentMethod:"razorpay"},109800,expected)).kind,"pending-payment");
    assert.equal(await verifyCandidatePayment(auth,pending,{...proof,razorpaySignature:"bogus"}),null);assert.equal(calls,1);
    assert.equal(await verifyCandidatePayment(auth,pending,proof),null);
    out={...pending,status:"processing",paymentStatus:"paid",totalPaise:100};assert.equal(await verifyCandidatePayment(auth,pending,proof),null);
    out={...pending,status:"processing",paymentStatus:"paid",providerOrderId:"order_other"};assert.equal(await verifyCandidatePayment(auth,pending,proof),null);
    out={...pending,status:"processing",paymentStatus:"paid"};assert.equal((await verifyCandidatePayment(auth,pending,proof))?.paymentStatus,"paid");
  }finally{globalThis.fetch=original;}
});
test("ambiguous timeout never retries or reports success; owner order read uses candidate fixed path",async()=>{
  const original=globalThis.fetch;let count=0;
  globalThis.fetch=async()=>{count++;throw Error("timeout");};
  try{
    assert.equal((await createCandidateOrder(auth,input,109800,expected)).kind,"unconfirmed");assert.equal(count,1);
    globalThis.fetch=async(url,opts)=>{assert.equal(url,auth.origin+"/wp-json/bazzaro/v2/orders");assert.equal(opts.method,"GET");assert.equal(opts.headers.Authorization,"Bearer "+auth.token);return new Response(JSON.stringify({orders:[order]}),{status:200});};
    assert.equal((await readCandidateOrders(auth))?.[0].orderId,1);
  }finally{globalThis.fetch=original;}
});
test("active checkout has no order writes or payment redirects and explicit unavailability",()=>{
  const source=readFileSync(new URL("../components/pages/CheckoutPageView.tsx",import.meta.url),"utf8");
  assert(source.includes("Checkout temporarily unavailable")&&source.includes("No guest or prepaid order can be submitted here"));
  assert(!/createCandidateOrder|beginHostedCheckout|createWordPressOrder|window\.location\.assign|clearCart\(/.test(source));
});

test("legacy success URL or browser receipt cannot display a false verified order",()=>{
 const view=readFileSync(new URL("../components/checkout/OrderConfirmation.tsx",import.meta.url),"utf8");
 const route=readFileSync(new URL("../components/pages/CheckoutSuccessPageView.tsx",import.meta.url),"utf8");
 assert(view.includes("Order status not verified here"));
 assert(!/readOrder\(|serverConfirmed|Your order has been received/.test(view));
 assert(!/URLSearchParams|label:"Confirmed"/.test(route));
});
