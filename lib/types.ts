export interface SubCategory {
  slug: string;
  name: string;
  description: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  subCategories: SubCategory[];
}

export interface Brand {
  slug: string;
  name: string;
  tagline: string;
  description: string;
}

export interface Product {
  slug: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  categorySlug: string;
  subCategorySlug: string;
  brandSlug: string;
  description: string;
  details: string[];
  sizes: string[];
  colors: string[];
  isNew?: boolean;
  isSale?: boolean;
  imageTone: "cream" | "black";
  /** Short, declarative highlights shown above Add to Cart (e.g. "Padded 15\" sleeve"). */
  bestFor?: string[];
  /** Star rating 1–5, decimal allowed. Optional. */
  rating?: number;
  /** Review count shown next to rating. Optional. */
  reviewCount?: number;
  /** Material composition line (e.g. "100% heavyweight cotton canvas"). */
  material?: string;
  /** Product dimensions line (e.g. "38 × 40 × 14 cm"). */
  dimensions?: string;
  /** Stock level. Omit or 0 = out of stock. */
  stock?: number;
  /** Custom SEO title for <title> and OpenGraph. */
  seoTitle?: string;
  /** Custom meta description for search engines. */
  seoDescription?: string;
  /** Search keywords / tags. */
  keywords?: string[];
}

export interface Collection {
  slug: string;
  name: string;
  description: string;
  seoDescription: string;
  productSlugs: string[];
}

export interface Guide {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  publishedAt: string;
  readTime: string;
}

export interface StoreLocation {
  slug: string;
  city: string;
  country: string;
  address: string;
  phone: string;
  hours: string;
  postcode: string;
}
