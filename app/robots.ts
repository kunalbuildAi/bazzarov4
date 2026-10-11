import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bazzaro.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/checkout", "/account", "/wishlist", "/search*"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
