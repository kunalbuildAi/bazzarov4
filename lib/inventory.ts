import type { Product } from "@/lib/types";

/** Unknown availability cannot be treated as confirmed inventory. */
export function isInStock(product: Product): boolean {
  return typeof product.stock === "number" && Number.isFinite(product.stock) && product.stock > 0;
}
