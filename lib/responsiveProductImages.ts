import cardThumbnails from "./data/cardThumbnailManifest.json";

type Thumb = { src: string; width: number };
type Primary = { width: number; variants: Thumb[] };
const images: Record<string, Primary> = cardThumbnails;

/** Only size variants of the exact released primary, never a guessed filename. */
export function productCardSrcSet(src: string): string | undefined {
  const image = images[src];
  if (!image?.variants.length) return undefined;
  return [...image.variants, { src, width: image.width }]
    .map((variant) => `${variant.src} ${variant.width}w`)
    .join(", ");
}

/** Conservative upper bounds across 2-, 3- and 4-column product grids. */
export const PRODUCT_CARD_SIZES =
  "(max-width: 1023px) 50vw, (max-width: 1279px) 34vw, (max-width: 1720px) 25vw, 430px";
