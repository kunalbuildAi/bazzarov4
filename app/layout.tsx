import type { Metadata } from "next";
import { Bodoni_Moda, Libre_Franklin } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StoreProviderClient } from "@/components/layout/StoreProviderClient";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { getProductsAsync } from "@/lib/data/products";
import { productImage } from "@/lib/images";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400"],
});

const franklin = Libre_Franklin({
  variable: "--font-franklin",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bazzaro.com"
  ),
  title: {
    default: "BAZZARO Studio | Art You Carry · Canvas Totes (₹600)",
    template: "%s | BAZZARO Studio",
  },
  description:
    "BAZZARO Studio — 100% heavyweight cotton canvas art-print totes. Screenprinted botanical, anime, and graphic editions at ₹600 flat with pan-India delivery.",
  openGraph: {
    siteName: "BAZZARO Studio",
    type: "website",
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
      className={`${bodoni.variable} ${franklin.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
        <StoreProviderClient>
          <a
            href="#main"
            className="skip-link"
          >
            Skip to content
          </a>
          <Header featured={featured} />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </StoreProviderClient>
      </body>
    </html>
  );
}
