import { Product } from "@/lib/types";

/** Per-subcategory highlight copy. Hand-authored; kept short and editorial. */
const SUB_HIGHLIGHTS: Record<string, string[]> = {
  mini: [
    "Fits phone, wallet, keys",
    "Top handles, no strap",
    "Sized for daily essentials",
  ],
  everyday: [
    "Roomy enough for a day's essentials",
    "Interior zip + slip pockets",
    "Holds its shape empty",
  ],
  "work-laptop": [
    "Padded 15\" laptop sleeve",
    "Interior organiser pocket",
    "Structured base for upright carry",
  ],
  weekender: [
    "Fits 1–2 nights away",
    "Wide gusseted base",
    "Compression straps inside",
  ],
};

/** Per-category tonal accent. */
const CATEGORY_HIGHLIGHTS: Record<string, string[]> = {
  canvas: [
    "100% heavyweight cotton canvas",
    "Reinforced corners",
    "Spot clean only",
  ],
  leather: [
    "Full-grain leather",
    "Develops a patina with wear",
    "Wipe clean, condition sparingly",
  ],
  "jute-eco": [
    "Low-impact natural fibre",
    "Hand-woven",
    "Lighter environmental footprint",
  ],
  "nylon-technical": [
    "Water-resistant ripstop",
    "Lightweight",
    "Made for the commute",
  ],
};

/** Per-condition call-outs. */
const CONDITION_HIGHLIGHTS = {
  new: ["New this season"],
  sale: ["On sale — limited stock"],
} as const;

/**
 * Derive 2-3 "best for" highlights for a product from its category,
 * subcategory, and condition flags. Stable order: condition > category >
 * subcategory. Result is deterministic so SSG output is reproducible.
 */
export function deriveBestFor(product: Product): string[] {
  const out: string[] = [];
  if (product.isSale) out.push(CONDITION_HIGHLIGHTS.sale[0]);
  else if (product.isNew) out.push(CONDITION_HIGHLIGHTS.new[0]);

  const cat = CATEGORY_HIGHLIGHTS[product.categorySlug] ?? [];
  out.push(...cat.slice(0, 1));

  const sub = SUB_HIGHLIGHTS[product.subCategorySlug] ?? [];
  out.push(...sub.slice(0, 2));

  return out;
}
