import type { Product, Guide } from "@/lib/types";
import { checkoutQuote } from "./checkoutPolicy.ts";
import { isInStock } from "./inventory.ts";

export const SITE =
  (typeof process !== "undefined" && process?.env?.PUBLIC_SITE_URL) ||
  "https://bazzaro.in";

export interface ProductJsonLdInput {
  product: Product;
  /** Image URL (absolute or relative) or array of images. */
  image?: string | string[];
}

export function productJsonLd({
  product,
  image,
}: ProductJsonLdInput) {
  const images = Array.isArray(image) ? image : image ? [image] : [];
  const absoluteImages = images.map((img) =>
    img.startsWith("http") ? img : `${SITE}${img.startsWith("/") ? "" : "/"}${img}`
  );

  const isJewellery = product.categorySlug === "jewellery";

  const ld: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    ...(absoluteImages.length ? { image: absoluteImages } : {}),
    url: `${SITE}/product/${product.slug}/`,
    "@id": `${SITE}/product/${product.slug}/#product`,
    itemCondition: "https://schema.org/NewCondition",
    brand: {
      "@type": "Brand",
      name: "BAZZARO",
      url: SITE,
    },
    category: isJewellery
      ? "Apparel & Accessories > Jewelry > Earrings"
      : "Apparel & Accessories > Handbags, Wallets & Cases > Handbags > Tote Bags",
    ...(product.material ? { material: product.material } : {}),
    ...(product.dimensions ? { size: product.dimensions } : {}),
    color: product.colors.join(", "),
    offers: {
      "@type": "Offer",
      url: `${SITE}/product/${product.slug}/`,
      priceCurrency: product.currency || "INR",
      price: product.price,
      availability: isInStock(product) ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "BAZZARO",
        url: SITE,
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "IN",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 7,
        merchantReturnLink: `${SITE}/shipping/`,
      },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: checkoutQuote(product.price, true).shippingCost,
          currency: "INR",
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "IN",
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 2,
            unitCode: "d",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 2,
            maxValue: 6,
            unitCode: "d",
          },
        },
      },
    },
  };

  return ld;
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "OnlineStore"],
    name: "BAZZARO",
    "@id": `${SITE}/#organization`,
    url: SITE,
    logo: `${SITE}/images/bazzaro_logo_dark_v2.png`,
    description: "Indian online store offering stainless steel earrings and canvas tote bags.",
    slogan: "Beyond Ordinary. Craft as Devotion.",
    currenciesAccepted: "INR",
    areaServed: "IN",
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      applicableCountry: "IN",
      returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
      merchantReturnDays: 7,
      merchantReturnLink: `${SITE}/shipping/`,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "concierge@bazzaro.in",
      availableLanguage: ["English", "Hindi"],
      areaServed: "IN",
    },
    sameAs: [
      "https://www.instagram.com/bazzaro_official",
      "https://in.pinterest.com/bazzaro_atelier",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "BAZZARO",
    "@id": `${SITE}/#website`,
    publisher: { "@id": `${SITE}/#organization` },
    url: SITE,
    description:
      "Shop waterproof stainless steel earrings, chunky hoops, baroque pearl drops, and 18oz organic canvas tote bags in India.",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE}/search/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(crumbs: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: c.href.startsWith("http") ? c.href : `${SITE}${c.href.startsWith("/") ? "" : "/"}${c.href}`,
    })),
  };
}

export function faqJsonLd(faqItems: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function collectionPageJsonLd({
  name,
  description,
  url,
  products = [],
}: {
  name: string;
  description: string;
  url: string;
  products?: Product[];
}) {
  const ld: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: url.startsWith("http") ? url : `${SITE}${url.startsWith("/") ? "" : "/"}${url}`,
  };

  if (products.length > 0) {
    ld.mainEntity = {
      "@type": "ItemList",
      numberOfItems: products.length,
      itemListElement: products.slice(0, 24).map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE}/product/${p.slug}/`,
        name: p.name,
      })),
    };
  }

  return ld;
}

export function articleJsonLd(guide: Guide) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.excerpt,
    url: `${SITE}/guide/${guide.slug}/`,
    ...( /^\d{4}-\d{2}-\d{2}$/.test(guide.publishedAt) ? { datePublished: guide.publishedAt } : {}),
    author: {
      "@type": "Organization",
      name: "BAZZARO",
      url: SITE,
    },
    publisher: {
      "@type": "Organization",
      name: "BAZZARO",
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/images/bazzaro_logo_dark_v2.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE}/guide/${guide.slug}/`,
    },
  };
}

/** Remote product and article text is untrusted. Prevent HTML script breakout. */
export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}
