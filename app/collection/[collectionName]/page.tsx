import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { Reveal } from "@/components/motion/Reveal";
import { getCollectionsAsync, getCollectionAsync } from "@/lib/data/collections";
import { getProductsAsync } from "@/lib/data/products";

export async function generateStaticParams() {
  const collections = await getCollectionsAsync();
  return collections.map((c) => ({ collectionName: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collectionName: string }>;
}): Promise<Metadata> {
  const { collectionName } = await params;
  const collection = await getCollectionAsync(collectionName);
  if (!collection) return {};
  return {
    title: collection.name,
    description: collection.seoDescription,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ collectionName: string }>;
}) {
  const { collectionName } = await params;
  const collection = await getCollectionAsync(collectionName);
  if (!collection) notFound();

  const allProducts = await getProductsAsync();
  const collectionProducts = allProducts.filter((p) =>
    collection.productSlugs.includes(p.slug)
  );

  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Collections", href: "/collections/" }, { label: collection.name }]} />
      <SectionHeading
        eyebrow="Collection"
        title={collection.name}
        description={collection.description}
        className="mt-6 mb-10"
      />

      <Reveal>
        <ProductGrid products={collectionProducts} />
      </Reveal>
    </Container>
  );
}
