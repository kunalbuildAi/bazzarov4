import { Product, Guide, Category, SubCategory } from "@/lib/types";
import { Review } from "@/lib/data/reviews";

export const SITE =
  (typeof process !== "undefined" && process?.env?.PUBLIC_SITE_URL) ||
  "https://bazzaro.in";

export interface ProductJsonLdInput {
  product: Product;
  /** Image URL (absolute or relative) or array of images. */
  image?: string | string[];
  /** Aggregate rating 1-5. */
  rating?: number;
  /** Review count. */
  reviewCount?: number;
  /** List of customer reviews */
  reviews?: Review[];
}

export function productJsonLd({
  product,
  image,
  rating = product.rating,
  reviewCount = product.reviewCount,
  reviews = [],
}: ProductJsonLdInput) {
  const images = Array.isArray(image) ? image : image ? [image] : [];
  const absoluteImages = images.map((img) =>
    img.startsWith("http") ? img : `${SITE}${img.startsWith("/") ? "" : "/"}${img}`
  );
  if (absoluteImages.length === 0) {
    absoluteImages.push(`${SITE}/icon.svg`);
  }

  const isJewellery = product.categorySlug === "jewellery";

  const ld: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: absoluteImages.length === 1 ? absoluteImages[0] : absoluteImages,
    sku: product.slug,
    mpn: `BAZ-${product.slug.toUpperCase()}`,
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
    countryOfOrigin: {
      "@type": "Country",
      name: "India",
    },
    offers: {
      "@type": "Offer",
      url: `${SITE}/product/${product.slug}/`,
      priceCurrency: product.currency || "INR",
      price: product.price,
      priceValidUntil: new Date(Date.now() + 1000 * 60 * 60 * 24 * 365)
        .toISOString()
        .slice(0, 10),
      availability:
        product.stock === 0
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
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
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/FreeReturn",
      },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: product.price >= 999 ? "0" : "99",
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
            maxValue: 4,
            unitCode: "d",
          },
        },
      },
    },
  };

  if (rating && rating > 0 && reviewCount && reviewCount > 0) {
    ld.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: rating.toFixed(1),
      reviewCount: String(reviewCount),
      bestRating: "5",
      worstRating: "1",
    };
  }

  if (reviews && reviews.length > 0) {
    ld.review = reviews.slice(0, 5).map((r) => ({
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: "5",
        worstRating: "1",
      },
      author: {
        "@type": "Person",
        name: r.author.split(" (")[0],
      },
      headline: r.title,
      reviewBody: r.body,
      datePublished: r.date,
    }));
  }

  return ld;
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "OnlineStore"],
    name: "BAZZARO",
    legalName: "BAZZARO Atelier Privé",
    url: SITE,
    logo: `${SITE}/icon.svg`,
    image: `${SITE}/images/hero_model_2k.jpg`,
    description:
      "Modern Indian atelier crafting waterproof 316L surgical stainless steel earrings with surgical 316L stainless steel finish and archival 18oz organic canvas carry. 100% hypoallergenic, sweatproof, and anti-tarnish.",
    slogan: "Beyond Ordinary. Craft as Devotion.",
    currenciesAccepted: "INR",
    paymentAccepted: "Credit Card, Debit Card, UPI, Net Banking, Cash on Delivery",
    priceRange: "₹600 - ₹2,500",
    foundingLocation: {
      "@type": "Place",
      name: "Paris & Jaipur",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Colaba Causeway, Fort",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400001",
      addressCountry: "IN",
    },
    telephone: "+91-98200-11223",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "20:00",
      },
    ],
    knowsAbout: [
      "316L Stainless Steel",
      "Waterproof Stainless Steel Jewellery",
      "Hypoallergenic Earrings",
      "Anti-Tarnish Jewellery",
      "Lost-Wax Casting",
      "Chunky Hoop Earrings",
      "GOTS-Certified Organic Canvas Totes",
    ],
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
    image: `${SITE}/images/hero_model_2k.jpg`,
    author: {
      "@type": "Organization",
      name: "BAZZARO Atelier Directorate",
      url: SITE,
    },
    publisher: {
      "@type": "Organization",
      name: "BAZZARO",
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/icon.svg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE}/guide/${guide.slug}/`,
    },
  };
}
