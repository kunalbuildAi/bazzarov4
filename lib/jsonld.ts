import { Product } from "@/lib/types";

const SITE =
  (typeof process !== "undefined" && process?.env?.NEXT_PUBLIC_SITE_URL) ||
  "https://www.bazzaro.com";

export interface ProductJsonLdInput {
  product: Product;
  /** Image URL (absolute or relative) or array of images. */
  image?: string | string[];
  /** Aggregate rating 1-5. */
  rating?: number;
  /** Review count. */
  reviewCount?: number;
}

export function productJsonLd({
  product,
  image,
  rating = product.rating,
  reviewCount = product.reviewCount,
}: ProductJsonLdInput) {
  const images = Array.isArray(image) ? image : image ? [image] : [];
  const absoluteImages = images.map((img) =>
    img.startsWith("http") ? img : `${SITE}${img}`
  );
  if (absoluteImages.length === 0) {
    absoluteImages.push(`${SITE}/icon.svg`);
  }

  const ld: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: absoluteImages.length === 1 ? absoluteImages[0] : absoluteImages,
    sku: product.slug,
    mpn: `BAZ-${product.slug.toUpperCase()}`,
    brand: {
      "@type": "Brand",
      name: (product.brandSlug || "bazzaro")
        .split("-")
        .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
        .join(" "),
    },
    category: product.categorySlug,
    ...(product.material ? { material: product.material } : {}),
    offers: {
      "@type": "Offer",
      url: `${SITE}/product/${product.slug}/`,
      priceCurrency: product.currency,
      price: product.price,
      availability:
        product.stock === 0
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      seller: { "@type": "Organization", name: "BAZZARO" },
    },
  };

  if (product.compareAtPrice && product.compareAtPrice > product.price) {
    (ld.offers as Record<string, unknown>).priceValidUntil = new Date(
      Date.now() + 1000 * 60 * 60 * 24 * 365
    )
      .toISOString()
      .slice(0, 10);
  }

  if (rating && rating > 0 && reviewCount && reviewCount > 0) {
    ld.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: rating.toFixed(1),
      reviewCount: String(reviewCount),
    };
  }

  return ld;
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BAZZARO",
    url: SITE,
    logo: `${SITE}/icon.svg`,
    description:
      "Tote bags in canvas, leather, jute and technical fabrics. One product, done properly.",
    sameAs: [],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "BAZZARO",
    url: SITE,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE}/search/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(
  crumbs: { label: string; href: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${SITE}${c.href}`,
    })),
  };
}
