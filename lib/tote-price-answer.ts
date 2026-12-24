import type { Product } from "./types";

/** Describe only the current reviewed catalogue, not stock or a guaranteed selling price. */
export function totePriceAnswer(
  products: Product[],
  reviewed: (product: Product) => boolean,
): string {
  const prices = products.filter(product =>
    ["canvas", "botanical-floral", "graphic-prints", "anime-manga"].includes(product.categorySlug) &&
    product.currency === "INR" && Number.isFinite(product.price) && product.price > 0 &&
    product.copyReviewStatus !== "image-mismatch" && reviewed(product)
  ).map(product => product.price);
  if (!prices.length) return "See each canvas tote bag listing for its current item price and dimensions.";
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const fmt = (value: number) => "₹" + new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(value);
  return min === max
    ? "The canvas totes currently listed at BAZZARO are priced at " + fmt(min) + " each, before delivery. Check the individual product listing for the current price and dimensions."
    : "BAZZARO's currently listed canvas totes range from " + fmt(min) + " to " + fmt(max) + " per bag, before delivery. Check the individual product listing for the current price and dimensions.";
}
