import type { APIRoute } from "astro";
import { getProductsAsync } from "@/lib/data/products";
import { productImages } from "@/lib/images";

const SITE = "https://bazzaro.com";

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const GET: APIRoute = async () => {
  const products = await getProductsAsync();

  const itemsXml = products
    .map((product) => {
      const isJewellery = product.categorySlug === "jewellery";
      const images = productImages(product.slug);
      const mainImage = images[0]
        ? images[0].startsWith("http")
          ? images[0]
          : `${SITE}${images[0].startsWith("/") ? "" : "/"}${images[0]}`
        : `${SITE}/icon.svg`;

      const additionalImages = images.slice(1, 6).map((img) => {
        const fullImg = img.startsWith("http")
          ? img
          : `${SITE}${img.startsWith("/") ? "" : "/"}${img}`;
        return `      <g:additional_image_link>${escapeXml(fullImg)}</g:additional_image_link>`;
      });

      const googleCategory = isJewellery ? "194" : "6552"; // 194 = Jewelry > Earrings, 6552 = Handbags
      const productType = isJewellery
        ? "Apparel & Accessories > Jewelry > Earrings"
        : "Apparel & Accessories > Handbags > Tote Bags";

      const priceStr = `${product.price.toFixed(2)} INR`;
      const availability = product.stock === 0 ? "out_of_stock" : "in_stock";
      const shippingPrice = product.price >= 999 ? "0.00 INR" : "99.00 INR";

      return `    <item>
      <g:id>${escapeXml(product.slug)}</g:id>
      <g:title>${escapeXml(product.name)}</g:title>
      <g:description>${escapeXml(product.description)}</g:description>
      <g:link>${SITE}/product/${product.slug}/</g:link>
      <g:image_link>${escapeXml(mainImage)}</g:image_link>
${additionalImages.join("\n")}
      <g:availability>${availability}</g:availability>
      <g:price>${priceStr}</g:price>
      ${
        product.compareAtPrice && product.compareAtPrice > product.price
          ? `<g:sale_price>${priceStr}</g:sale_price>`
          : ""
      }
      <g:brand>BAZZARO</g:brand>
      <g:condition>new</g:condition>
      <g:google_product_category>${googleCategory}</g:google_product_category>
      <g:product_type>${escapeXml(productType)}</g:product_type>
      <g:mpn>BAZ-${product.slug.toUpperCase()}</g:mpn>
      <g:identifier_exists>no</g:identifier_exists>
      ${
        product.material
          ? `<g:material>${escapeXml(product.material)}</g:material>`
          : ""
      }
      ${
        product.colors?.length
          ? `<g:color>${escapeXml(product.colors.join("/"))}</g:color>`
          : ""
      }
      <g:shipping>
        <g:country>IN</g:country>
        <g:service>Insured Express Air</g:service>
        <g:price>${shippingPrice}</g:price>
      </g:shipping>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>BAZZARO Official Store Product Feed</title>
    <link>${SITE}</link>
    <description>Official Google Merchant Center Product Feed for BAZZARO Waterproof Stainless Steel Jewellery &amp; Archival Carry</description>
${itemsXml}
  </channel>
</rss>`;

  return new Response(xml.trim(), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
};

