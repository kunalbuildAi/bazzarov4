/** Browser-safe category membership: Canvas is an explicit parent of tote
 * categories, not "everything except jewellery" or a slug substring guess. */
const canvasCategories = new Set(["canvas", "totes", "botanical-floral", "anime-manga", "graphic-prints"]);

export function matchesCatalogueCategory(product: {categorySlug: string}, categorySlug: string): boolean {
  return categorySlug === "canvas" ? canvasCategories.has(product.categorySlug) : product.categorySlug === categorySlug;
}
