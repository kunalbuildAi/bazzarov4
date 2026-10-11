import type { MetadataRoute } from "next";
import { getCategoriesAsync } from "@/lib/data/categories";
import { getProductsAsync } from "@/lib/data/products";
import { getBrandsAsync } from "@/lib/data/brands";
import { getCollectionsAsync } from "@/lib/data/collections";
import { guides } from "@/lib/data/guides";
import { locations } from "@/lib/data/locations";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bazzaro.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products, brands, collections] = await Promise.all([
    getCategoriesAsync(),
    getProductsAsync(),
    getBrandsAsync(),
    getCollectionsAsync(),
  ]);

  const staticRoutes = [
    "",
    "/shop/",
    "/categories/",
    "/brands/",
    "/collections/",
    "/guides/",
    "/locations/",
    "/faq/",
    "/about/",
    "/sustainability/",
    "/contact/",
    "/lookbook/",
    "/privacy/",
    "/terms/",
    "/shipping/",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const categoryRoutes = categories.map((c) => ({
    url: `${baseUrl}/category/${c.slug}/`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const subCategoryRoutes = categories.flatMap((c) =>
    c.subCategories.map((s) => ({
      url: `${baseUrl}/category/${c.slug}/${s.slug}/`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }))
  );

  const productRoutes = products.map((p) => ({
    url: `${baseUrl}/product/${p.slug}/`,
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  const brandRoutes = brands.map((b) => ({
    url: `${baseUrl}/brand/${b.slug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const collectionRoutes = collections.map((c) => ({
    url: `${baseUrl}/collection/${c.slug}/`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const guideRoutes = guides.map((g) => ({
    url: `${baseUrl}/guide/${g.slug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.4,
  }));

  const locationRoutes = locations.map((l) => ({
    url: `${baseUrl}/location/${l.slug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.4,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...subCategoryRoutes,
    ...productRoutes,
    ...brandRoutes,
    ...collectionRoutes,
    ...guideRoutes,
    ...locationRoutes,
  ];
}
