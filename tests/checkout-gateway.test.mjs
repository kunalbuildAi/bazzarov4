import assert from "node:assert/strict";
import test from "node:test";
import {validateHostedPayment, trustedHttpsOrigin, beginHostedCheckout} from "../lib/checkoutGateway.ts";
const origin = "https://checkout.example.test";
const good = { status:"pending_payment", currency:"INR", orderId:"test-42", total:1424.05, paymentUrl: origin+"/checkout/order-pay/42/?pay_for_order=true&key=wc_order_test" };
test("accepts only verified hosted WooCommerce pay URL for the correct quote",()=>assert.deepEqual(validateHostedPayment(good,origin,1424.05),{url:good.paymentUrl,orderId:good.orderId}));
test("rejects insecure, wrong-host and non-pay redirects",()=>{
 for(const paymentUrl of ["http://checkout.example.test/checkout/order-pay/42/?pay_for_order=true&key=x", "https://evil.test/checkout/order-pay/42/?pay_for_order=true&key=x", origin+"/other?pay_for_order=true&key=x", origin+"/checkout/order-pay/42/?pay_for_order=true"]) {
   assert.equal(validateHostedPayment({...good,paymentUrl},origin,1424.05),null);
 }
});
test("rejects incorrect amount/currency and invalid state",()=>{
 for(const r of [{...good,total:1},{...good,currency:"USD"},{...good,status:"paid"},{...good,orderId:""}]) assert.equal(validateHostedPayment(r,origin,1424.05),null);
});

test("only bare HTTPS order origins are accepted",()=>{
 for(const raw of [undefined, "http://example.test", "https://user:pass@example.test", "https://example.test/path", "https://example.test/?a=1", "https://example.test/#x"]) assert.equal(trustedHttpsOrigin(raw),null);
 assert.equal(trustedHttpsOrigin("https://example.test/"),"https://example.test");
});
test("insecure order endpoint is rejected before attempting a fetch", async()=>{
 await assert.rejects(beginHostedCheckout({}, "http://example.test", origin, 100), /Secure order service/);
});
