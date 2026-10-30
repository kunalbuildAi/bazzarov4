import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WishlistGrid } from "@/components/wishlist/WishlistGrid";
import { getProductsAsync } from "@/lib/data/products";
import { Sparkles } from "lucide-react";

export const metadata: Metadata = { 
  title: "Atelier Vault & Saved Pieces — BAZZARO",
  description: "View and manage your curated selection of fine jewellery and archival canvas carry."
};

export default async function WishlistPage() {
  const products = await getProductsAsync();
  return (
    <div className="bg-canvas min-h-screen text-ink">
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Atelier Vault" }]} />

          <div className="mt-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
              <Sparkles size={11} className="text-caramel" />
              <span>Personal Selection</span>
            </div>
            <h1 className="serif-display text-4xl sm:text-6xl mt-4 leading-tight">
              The Private Vault
            </h1>
            <p className="font-editorial-serif text-xl sm:text-2xl text-ink/75 mt-4 leading-relaxed">
              Your curated wishlist of fine anti-tarnish stainless steel talismans, sculptural cuffs, and heavyweight canvas carry.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <WishlistGrid products={products} />
      </Container>
    </div>
  );
}
