import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  async redirects() {
    return [
      {
        source: "/products/:path*",
        destination: "/product/:path*",
        permanent: true,
      },
      {
        source: "/product/classic-canvas-tote",
        destination: "/product/archival-everyday-tote/",
        permanent: true,
      },
      {
        source: "/archive",
        destination: "/lookbook/",
        permanent: true,
      },
    ];
  },
  async headers() {
    const isProd = process.env.NODE_ENV === "production";
    const csp = [
      "default-src 'self'",
      // Scripts: Next.js needs eval for dev HMR; allow inline + JSON-LD scripts.
      isProd
        ? "script-src 'self' 'unsafe-inline' https://checkout.razorpay.com"
        : "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://checkout.razorpay.com",
      // Styles: Tailwind v4 + GSAP + inline-style tag for View Transitions.
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      // Fonts: Google Fonts for Bodoni + Libre Franklin.
      "font-src 'self' https://fonts.gstatic.com data:",
      // Images: anything (Picsum stand-ins during dev + future CDN).
      "img-src 'self' data: blob: https:",
      // Media uploads (none today, future-proofing).
      "media-src 'self'",
      // Razorpay iframe + checkout.
      "frame-src 'self' https://checkout.razorpay.com https://api.razorpay.com",
      "child-src 'self' https://checkout.razorpay.com",
      // Fetch for XHR/fetch (allow self, Razorpay, and Medusa backend URL).
      `connect-src 'self' https://api.razorpay.com https://lumberjack.razorpay.com ${process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || ""} ${process.env.NEXT_PUBLIC_SITE_URL || ""}`.trim(),
      // Form actions to self only.
      "form-action 'self'",
      // Embedding restrictions.
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "object-src 'none'",
    ].join("; ");

    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
          ...(isProd
            ? [
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=31536000; includeSubDomains; preload",
                },
              ]
            : []),
        ],
      },
    ];
  },
};

export default nextConfig;
