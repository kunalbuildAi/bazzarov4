import fs from "node:fs";
import path from "node:path";
import { publicPhotoPaths } from "@/lib/productPhotos";

// Server-only. The reviewed registry deliberately omits mismatched or missing photos.
const imageCache = new Map<string, string[]>();
function validAsset(url: string): boolean {
  if (!url.startsWith("/images/") || url.includes("..")) return false;
  try {
    const file = path.join(process.cwd(), "public", url.slice(1));
    return fs.statSync(file).isFile() && fs.statSync(file).size > 5000;
  } catch { return false; }
}
export function productImages(slug: string): string[] {
  const cached = imageCache.get(slug);
  if (cached) return cached;
  const images = publicPhotoPaths(slug).filter(validAsset);
  imageCache.set(slug, images);
  return images;
}
export function productImage(slug: string): string | null {
  return productImages(slug)[0] ?? null;
}
