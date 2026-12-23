import type { Product } from "./types";

/** The same plain, verifiable FAQ is visible and used for JSON-LD. */
export function productFaqs(product: Product): Array<{q:string;a:string}> {
  const identity = product.copyReviewStatus === "image-mismatch"
    ? {q:"Are the product details verified?",a:"The displayed images and current item specifications are under review. Please check again before purchase."}
    : {q:"What are the product dimensions?",a:product.dimensions ? "The catalogue lists this item at "+product.dimensions+". Confirm fit and measurements before purchase." : "Measurements are pending confirmation."};
  return [
    identity,
    {q:"What about material and care?",a:"Composition, finish and care instructions should be confirmed before purchase. No performance or sensitivity guarantee is made."},
    {q:"What is the shipping and exchange policy?",a:"Delivery is free above ₹999; ₹99 otherwise. Eligible items may be exchanged or returned for store credit within seven days. Checkout is temporarily unavailable."},
  ];
}
