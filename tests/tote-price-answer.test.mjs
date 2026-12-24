import test from "node:test";
import assert from "node:assert/strict";
import {totePriceAnswer} from "../lib/tote-price-answer.ts";
const base={slug:"tote",categorySlug:"canvas",currency:"INR",price:600,copyReviewStatus:"reference-review"};
test("same reviewed current price is direct, single price and not an availability claim",()=>{
 const s=totePriceAnswer([base,{...base,slug:"second",categorySlug:"graphic-prints"}],()=>true);
 assert(s.includes("₹600 each, before delivery"));
 assert(!/in stock|buy now/i.test(s));
});
test("dynamic range for different valid prices, including grouped Indian rupees",()=>{
 assert(totePriceAnswer([base,{...base,price:1250}],()=>true).includes("₹600 to ₹1,250"));
});
test("excludes jewellery, unreviewed photos, mismatch, invalid or non-INR prices",()=>{
 const rejected=[{...base,categorySlug:"jewellery"},{...base,price:NaN},{...base,price:-3},{...base,currency:"USD"},{...base,copyReviewStatus:"image-mismatch"},{...base,slug:"unreviewed"}];
 assert.equal(totePriceAnswer(rejected,p=>p.slug!=="unreviewed"),"See each canvas tote bag listing for its current item price and dimensions.");
});
