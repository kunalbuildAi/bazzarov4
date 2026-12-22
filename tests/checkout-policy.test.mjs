import assert from "node:assert/strict";
import test from "node:test";
import {checkoutQuote, reviewCodOrder} from "../lib/checkoutPolicy.ts";

test("domestic shipping is ₹99 at and below ₹999", () => {
  assert.deepEqual(checkoutQuote(600, true), {subtotal:600, shippingCost:99, discount:0, total:699});
  assert.deepEqual(checkoutQuote(999, true), {subtotal:999, shippingCost:99, discount:0, total:1098});
});
test("free above ₹999 and included tax is not added again", () => {
  assert.deepEqual(checkoutQuote(999.01, true), {subtotal:999.01, shippingCost:0, discount:0, total:999.01});
  assert.deepEqual(checkoutQuote(1499, true), {subtotal:1499, shippingCost:0, discount:0, total:1499});
});
test("empty cart does not get shipping", () => assert.equal(checkoutQuote(0,false).total,0));
test("invalid subtotal rejected", () => assert.throws(() => checkoutQuote(NaN,true)));
test("missing API response does not confirm an order", () => {
  for (const result of [null, undefined, {}, {status:"processing"}]) {
    assert.equal(reviewCodOrder(result,1499).kind,"unconfirmed");
  }
});
test("rejected, pending, mismatched or non-INR order is not confirmed", () => {
  for (const result of [{id:9,status:"failed",total:1499},
      {id:9,status:"pending",total:1499},{id:9,status:"processing",total:1644},
      {id:9,status:"processing",total:1499,currency:"USD"}, {id:9,status:"processing",total:1499}]) {
    assert.equal(reviewCodOrder(result,1499).kind,"review");
  }
});
test("only persisted order with matching total is accepted", () => {
  assert.deepEqual(reviewCodOrder({id:9,orderNumber:"123",status:"processing",total:"1499.00",currency:"INR"},1499),
    {kind:"confirmed",id:"BAZ-#123",total:1499});
});

test("5% off all prepaid orders, tax remains inclusive", () => {
 assert.deepEqual(checkoutQuote(1499,true,"online"),{subtotal:1499,shippingCost:0,discount:74.95,total:1424.05});
 assert.deepEqual(checkoutQuote(999,true,"online"),{subtotal:999,shippingCost:99,discount:49.95,total:1048.05});
});
