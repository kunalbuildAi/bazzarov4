import type { Product } from "@/lib/types";
import releasedProductPhotos from "./data/releasedProductPhotos.json";

type GalleryAsset = { src: string; kind: "reference" | "illustrative" | "colour-concept" };
type PhotoRecord = { gallery?: GalleryAsset[]; original: string; primary: string; isStudio: boolean; sourceCategory: string; sourceDimensions: string | null; alt: string };
const photos = releasedProductPhotos as Record<string, PhotoRecord>;

/** Only identity-reviewed photos may appear in the public catalogue.
 *  This is a reversible merchandising gate; WooCommerce rows remain untouched.
 */
export const releasedPhoto = (slug: string): PhotoRecord | undefined => photos[slug];
export const isCataloguePhotoReady = (p: Product): boolean => {
  const photo = releasedPhoto(p.slug);
  return Boolean(photo && photo.sourceCategory === p.categorySlug && photo.sourceDimensions === p.dimensions && p.copyReviewStatus === "reference-review");
};
export const isStudioPhoto = (src?: string | null): boolean => Boolean(src?.startsWith("/images/studio-primary/"));
export const publicPhotoPaths = (slug: string): string[] => {
  const photo = releasedPhoto(slug);
  return photo ? [...new Set([photo.primary, photo.original, ...(photo.gallery ?? []).map(asset => asset.src)])] : [];
};

export const galleryViewLabel = (slug: string, src: string): string => {
  const kind = releasedPhoto(slug)?.gallery?.find(asset => asset.src === src)?.kind;
  if (isStudioPhoto(src)) return "Studio illustration";
  if (kind === "colour-concept") return "Colour illustration · availability not confirmed";
  if (kind === "illustrative") return "Lifestyle illustration";
  return "Catalogue reference";
};
