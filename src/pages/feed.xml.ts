import type { APIRoute } from "astro";
import { getProductsAsync } from "@/lib/data/products";
import { productImages } from "@/lib/images";

const SITE = "https://bazzaro.in";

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
      const images = productImages(product.slug).filter(src => !src.startsWith("/images/studio-primary/"));
      if (!images.length) return "";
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

      // Google Merchant Center Price logic:
      // If an item is on sale, <g:price> is the regular (original) price, and <g:sale_price> is the lower discounted price.
      // <g:sale_price> MUST be strictly less than <g:price>.
      const hasDiscount = Boolean(
        product.compareAtPrice && product.compareAtPrice > product.price
      );
      const regularPrice = hasDiscount
        ? product.compareAtPrice!
        : product.price;
      const salePrice = product.price;

      const regularPriceStr = `${regularPrice.toFixed(2)} INR`;
      const salePriceStr = `${salePrice.toFixed(2)} INR`;
      const availability = "out_of_stock"; // online checkout is paused
      const shippingPrice = product.price > 999 ? "0.00 INR" : "99.00 INR";
      const sizeValue = product.sizes?.length ? product.sizes[0] : (product.dimensions || "One Size");
      const colorValue = product.colors?.length
        ? product.colors.join("/")
        : isJewellery
        ? "Gold-Tone"
        : "Natural Cream";
      const weightValue = isJewellery ? "0.08 kg" : "0.35 kg";

      return `    <item>
      <g:id>${escapeXml(product.slug)}</g:id>
      <g:title>${escapeXml(product.name)}</g:title>
      <g:description>${escapeXml(product.description)}</g:description>
      <g:link>${SITE}/product/${product.slug}/</g:link>
      <g:image_link>${escapeXml(mainImage)}</g:image_link>
${additionalImages.length ? additionalImages.join("\n") + "\n" : ""}\
      <g:availability>${availability}</g:availability>
      <g:price>${regularPriceStr}</g:price>
      ${hasDiscount ? `<g:sale_price>${salePriceStr}</g:sale_price>` : ""}
      <g:brand>BAZZARO</g:brand>
      <g:condition>new</g:condition>
      <g:google_product_category>${googleCategory}</g:google_product_category>
      <g:product_type>${escapeXml(productType)}</g:product_type>
      <g:mpn>BAZ-${product.slug.toUpperCase()}</g:mpn>
      <g:identifier_exists>no</g:identifier_exists>
      <g:age_group>adult</g:age_group>
      <g:gender>unisex</g:gender>
      <g:size>${escapeXml(sizeValue)}</g:size>
      <g:color>${escapeXml(colorValue)}</g:color>
      <g:shipping_weight>${weightValue}</g:shipping_weight>
      ${
        product.material
          ? `<g:material>${escapeXml(product.material)}</g:material>`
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
    <description>Official Google Merchant Center Product Feed for BAZZARO Earrings &amp; Canvas Tote Bags</description>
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

