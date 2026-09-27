import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WishlistGrid } from "@/components/wishlist/WishlistGrid";
import { getProductsAsync } from "@/lib/data/products";

export const metadata: Metadata = { title: "Wishlist" };

export default async function WishlistPage() {
  const products = await getProductsAsync();
  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Wishlist" }]} />
      <h1 className="font-display text-3xl md:text-5xl mt-4 mb-10">Wishlist</h1>
      <WishlistGrid products={products} />
    </Container>
  );
}
