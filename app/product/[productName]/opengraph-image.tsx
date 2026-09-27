import { ImageResponse } from "next/og";
import { getProductAsync } from "@/lib/data/products";
import { getBrand } from "@/lib/data/brands";

export const runtime = "nodejs";
export const alt = "BAZZARO product";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ productName: string }>;
}) {
  const { productName } = await params;
  const product = await getProductAsync(productName);
  if (!product) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#f3ede2",
            color: "#14120f",
            fontFamily: "serif",
            fontSize: 64,
          }}
        >
          BAZZARO
        </div>
      ),
      { ...size }
    );
  }
  const brand = getBrand(product.brandSlug);
  const displayPrice = product.isSale
    ? `₹${product.price} (was ₹${product.compareAtPrice})`
    : `₹${product.price}`;


  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#f3ede2",
          color: "#14120f",
          padding: 80,
          fontFamily: "serif",
        }}
      >
        {/* Top eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 24,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#a8192e",
            fontFamily: "sans-serif",
          }}
        >
          {brand?.name ?? "BAZZARO"}
        </div>

        {/* Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 40,
            fontSize: 96,
            lineHeight: 1.05,
            letterSpacing: -3,
          }}
        >
          {product.name}
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Price + CTA */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 40,
          }}
        >
          <div
            style={{
              fontSize: 48,
              letterSpacing: -1,
              color: product.isSale ? "#a8192e" : "#14120f",
              fontFamily: "sans-serif",
            }}
          >
            {displayPrice}
          </div>
          <div
            style={{
              fontSize: 28,
              letterSpacing: 4,
              textTransform: "uppercase",
              borderTop: "1px solid #14120f",
              paddingTop: 12,
              fontFamily: "sans-serif",
            }}
          >
            bazzaro.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
