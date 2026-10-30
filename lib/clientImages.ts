export const CLIENT_CUSTOM_IMAGES: Record<string, string> = {
  "croissant-dome-hoops": "/images/products/croissant-dome-hoops.jpg",
  "goccia-teardrop-hoops": "/images/products/goccia-teardrop-hoops.jpg",
  "fleur-baroque-pearl-drops": "/images/products/fleur-baroque-pearl-drops.jpg",
  "solaris-fan-tassel-drops": "/images/products/solaris-fan-tassel-drops.jpg",
  "helios-sunburst-drops": "/images/products/helios-sunburst-drops.jpg",
  "corda-braided-rope-hoops": "/images/products/corda-braided-rope-hoops.jpg",
  "riviera-ribbed-huggies": "/images/products/riviera-ribbed-huggies.jpg",
  "archival-everyday-tote": "/images/tote_hero.jpg",
};

export function getClientProductImage(slug: string): string {
  return CLIENT_CUSTOM_IMAGES[slug] ?? `/images/products/${slug}.jpg`;
}
