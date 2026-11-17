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
          // Any valid product photo file over 5KB
          if (stats.size > 5000) {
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
  "archival-everyday-tote": ["/images/tote_hero.jpg", "/images/tote_packshot.jpg", "/images/shop_totes.jpg"],
  "hogwarts-white-tote": [
    "/images/products/canvas-laptop-tote.jpg",
    "/images/products/canvas-laptop-tote-2.jpg",
    "/images/products/canvas-laptop-tote-3.jpg",
  ],
  "hogwarts-blue-tote": [
    "/images/products/canvas-weekender-tote.jpg",
    "/images/products/canvas-weekender-tote-2.jpg",
    "/images/products/canvas-weekender-tote-3.jpg",
  ],
  "chemistry-nerd-tote": [
    "/images/products/canvas-mini-tote.jpg",
    "/images/products/canvas-mini-tote-2.jpg",
    "/images/products/canvas-mini-tote-3.jpg",
  ],
  "anime-art-tote": [
    "/images/products/heavyweight-canvas-tote.jpg",
    "/images/products/heavyweight-canvas-tote-2.jpg",
    "/images/products/heavyweight-canvas-tote-3.jpg",
  ],
  "manga-scene-tote": [
    "/images/products/structured-canvas-work-tote.jpg",
    "/images/products/structured-canvas-work-tote-2.jpg",
    "/images/products/structured-canvas-work-tote-3.jpg",
  ],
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
    if (shot) images.push(shot);
  }
  imageCache.set(slug, images);
  return images;
}

/** Primary image URL for a product, or null when no local photo exists. */
export function productImage(slug: string): string | null {
  const images = productImages(slug);
  return images[0] ?? null;
}
