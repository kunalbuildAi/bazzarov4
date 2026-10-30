export const CLIENT_CUSTOM_IMAGES: Record<string, string> = {
  "croissant-dome-hoops": "/images/products/croissant-dome-hoops.jpg",
  "orbit-ring": "/images/obsessions_orbit_ring_packshot.jpg",
  "everyday-pendant": "/images/obsessions_pendant_packshot.jpg",
  "form-ring": "/images/obsessions_form_ring_packshot.jpg",
  "solis-amulet": "/images/monograph_macro.jpg",
  "solis-cuff": "/images/monograph_candid.jpg",
  "goccia-teardrop-hoops": "/images/products/goccia-teardrop-hoops.jpg",
  "archival-everyday-tote": "/images/tote_hero.jpg",
};

export function getClientProductImage(slug: string): string {
  return CLIENT_CUSTOM_IMAGES[slug] ?? `/images/products/${slug}.jpg`;
}
