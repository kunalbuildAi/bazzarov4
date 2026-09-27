import { Product } from "@/lib/types";

/** Treat stock=undefined as "always in stock" (default for new product lines). */
export function isInStock(product: Product): boolean {
  return product.stock === undefined || product.stock > 0;
}
