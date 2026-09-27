import { ImageResponse } from "next/og";
import { getProductAsync } from "@/lib/data/products";
import { getCategory } from "@/lib/data/categories";

export const runtime = "edge";
export const alt = "BAZZARO product";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bazzaro.com";

export async function generateImageMetadata({
  params,
}: {
  params: { slug: string };
}) {
  return [{ id: params.slug, size, contentType, alt }];
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const product = await getProductAsync(slug);
  if (!product) {
    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#f3ede2",
            color: "#14120f",
            fontFamily: "serif",
          }}
        >
          <div style={{ fontSize: 48 }}>BAZZARO</div>
        </div>
      ),
      { ...size }
    );
  }

  const cat = getCategory(product.categorySlug);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#f3ede2",
          color: "#14120f",
          fontFamily: "serif",
          padding: "80px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 20,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#a8192e",
          }}
        >
          BAZZARO · {cat?.name ?? product.categorySlug}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flexGrow: 1,
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: 88,
              fontWeight: 500,
              lineHeight: 1.05,
              marginBottom: 32,
              maxWidth: 1000,
            }}
          >
            {product.name}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 32,
              color: "#14120fcc",
              marginBottom: 16,
            }}
          >
            ₹{product.price.toLocaleString("en-IN")}

          </div>

          {product.bestFor && product.bestFor.length > 0 && (
            <div
              style={{
                display: "flex",
                fontSize: 24,
                color: "#14120faa",
                marginTop: 16,
              }}
            >
              {product.bestFor.slice(0, 2).join(" · ")}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            color: "#14120faa",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          <span>Tote Bag</span>
          <span>{SITE.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
