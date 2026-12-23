import { publicPhotoPaths } from "@/lib/productPhotos";
export function getClientProductImage(slug: string): string | undefined {
  return publicPhotoPaths(slug)[0];
}
