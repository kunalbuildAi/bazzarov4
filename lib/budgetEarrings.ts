import type { Product } from "./types";
export const BUDGET_EARRINGS_SLUG = "earrings-under-1000";
export const BUDGET_EARRINGS_LIMIT = 1000;
/** A strict merchandise-price collection, not a shipping or price guarantee. */
export function selectBudgetEarrings(products: Product[], hasReviewedPhoto: (p: Product) => boolean): Product[] {
  return products.filter(p => p.categorySlug === "jewellery" && p.currency === "INR" &&
    Number.isFinite(p.price) && p.price > 0 && p.price < BUDGET_EARRINGS_LIMIT &&
    p.copyReviewStatus !== "image-mismatch" && hasReviewedPhoto(p) &&
    (p.stock === undefined || (Number.isFinite(p.stock) && p.stock > 0)))
    .sort((a,b) => a.price-b.price || a.slug.localeCompare(b.slug));
}
