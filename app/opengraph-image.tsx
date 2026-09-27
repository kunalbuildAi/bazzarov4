import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "BAZZARO — Tote bags, considered";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          BAZZARO
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 60,
            fontSize: 110,
            lineHeight: 1.02,
            letterSpacing: -4,
            maxWidth: 900,
          }}
        >
          The tote, considered.
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 32,
            color: "#14120f99",
            maxWidth: 760,
            lineHeight: 1.3,
            fontFamily: "sans-serif",
          }}
        >
          100% heavyweight cotton canvas art-print totes. Screenprinted studio editions at ₹600 flat.
        </div>
      </div>
    ),
    { ...size }
  );
}
