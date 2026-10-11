import fs from "node:fs";
import path from "node:path";

// Real product photography lives in `public/images/products/`. This module is
// server-only: it reads the filesystem at request/build time. Client components
// must NOT import it (a client import of `node:fs` fails the build).
//
// Convention: drop files named `<slug>.jpg` (primary card + gallery shot 1) and
// `<slug>-2.jpg` … `<slug>-N.jpg` (additional gallery shots). Supported
// extensions: jpg, jpeg, webp, png.
//
// When no local photo exists for a slug, callers fall back to the Picsum
// stand-in (PlaceholderImage keeps that behavior via its `src` prop).

const PRODUCT_IMG_DIR = path.join(process.cwd(), "public", "images", "products");
const EXTS = [".jpg", ".jpeg", ".webp", ".png"] as const;

// Memoize per slug (negatives too): the catalog is static, so every product
// resolves exactly once instead of doing up to 8 fs.existsSync calls per card
// on every per-request render (shop page ~276 stats/request).
const imageCache = new Map<string, string[]>();

function findFile(slug: string): string | null {
  if (typeof window !== "undefined" || !fs || typeof fs.existsSync !== "function") {
    return `/images/products/${slug}.jpg`;
  }
  try {
    for (const ext of EXTS) {
      const file = path.join(PRODUCT_IMG_DIR, `${slug}${ext}`);
      if (fs.existsSync(file)) {
        try {
          const stats = fs.statSync(file);
          // Stand-in generated SVGs converted to JPG are ~25KB. Real studio photos are >35KB.
          if (stats.size > 35000) {
            return `/images/products/${slug}${ext}`;
          }
        } catch {
          // fallback
        }
      }
    }
  } catch {
    return `/images/products/${slug}.jpg`;
  }
  return null;
}

const CUSTOM_IMAGE_MAP: Record<string, string[]> = {
  "sculpted-drop-earrings": ["/images/obsessions_earrings_packshot.jpg", "/images/obsessions_earrings_worn.jpg", "/images/shop_earrings.jpg"],
  "orbit-ring": ["/images/obsessions_orbit_ring_packshot.jpg", "/images/obsessions_orbit_ring_worn.jpg", "/images/shop_rings.jpg"],
  "everyday-pendant": ["/images/obsessions_pendant_packshot.jpg", "/images/obsessions_pendant_worn.jpg", "/images/shop_pendants.jpg"],
  "form-ring": ["/images/obsessions_form_ring_packshot.jpg", "/images/obsessions_form_ring_worn.jpg", "/images/shop_rings.jpg"],
  "solis-amulet": ["/images/monograph_macro.jpg", "/images/hero_model_2k.jpg", "/images/obsessions_pendant_worn.jpg"],
  "solis-cuff": ["/images/monograph_candid.jpg", "/images/monograph_model.jpg", "/images/moment_poster.jpg"],
  "contour-hoops": ["/images/shop_earrings.jpg", "/images/monograph_model.jpg", "/images/obsessions_earrings_worn.jpg"],
  "archival-everyday-tote": ["/images/tote_hero.jpg", "/images/tote_packshot.jpg", "/images/shop_totes.jpg"],
};

/** Local images for a product: `[<slug>, <slug>-2, <slug>-3, …]`, possibly empty. */
export function productImages(slug: string): string[] {
  const cached = imageCache.get(slug);
  if (cached !== undefined) return cached;
  if (CUSTOM_IMAGE_MAP[slug]) {
    imageCache.set(slug, CUSTOM_IMAGE_MAP[slug]);
    return CUSTOM_IMAGE_MAP[slug];
  }
  const images: string[] = [];
  const primary = findFile(slug);
  if (primary) images.push(primary);
  for (let i = 2; i <= 8; i++) {
    const shot = findFile(`${slug}-${i}`);
    if (!shot) break;
    images.push(shot);
  }
  imageCache.set(slug, images);
  return images;
}

/** Primary image URL for a product, or null when no local photo exists. */
export function productImage(slug: string): string | null {
  const images = productImages(slug);
  return images[0] ?? null;
}
