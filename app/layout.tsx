import type { Metadata } from "next";
import { Bodoni_Moda, Cormorant_Garamond, Manrope, Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StoreProviderClient } from "@/components/layout/StoreProviderClient";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { getProductsAsync } from "@/lib/data/products";
import { productImage } from "@/lib/images";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bazzaro.com"
  ),
  title: {
    default: "BAZZARO — Beyond Ordinary | Fine Jewellery & Atelier Objects",
    template: "%s | BAZZARO",
  },
  description:
    "Jewellery & objects for everyday expression. Sculpted in liquid vermeil, crafted with stillness and tactile warmth. Curated in Mumbai & Paris.",
  openGraph: {
    siteName: "BAZZARO",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Pre-resolve featured product image URLs on the server so the client
  // Header component never imports node:fs.
  const products = await getProductsAsync();
  const featured = products
    .filter((p) => p.isNew)
    .slice(0, 4)
    .map((p) => ({ product: p, imageSrc: productImage(p.slug) }));
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${cormorant.variable} ${manrope.variable} ${montserrat.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-canvas text-ink font-sans selection:bg-brand-caramel selection:text-brand-ivory overflow-x-clip" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
        <StoreProviderClient>
          <SmoothScroll>
            <a
              href="#main"
              className="skip-link"
            >
              Skip to content
            </a>
            <Header featured={featured} />
            <main id="main" className="flex-1">{children}</main>
            <Footer />
          </SmoothScroll>
        </StoreProviderClient>
      </body>
    </html>
  );
}
