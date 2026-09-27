import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { Reveal } from "@/components/motion/Reveal";
import { getBrandsAsync, getBrandAsync } from "@/lib/data/brands";
import { getProductsByBrandAsync } from "@/lib/data/products";

export async function generateStaticParams() {
  const brands = await getBrandsAsync();
  return brands.map((b) => ({ brandName: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brandName: string }>;
}): Promise<Metadata> {
  const { brandName } = await params;
  const brand = await getBrandAsync(brandName);
  if (!brand) return {};
  return {
    title: brand.name,
    description: `${brand.tagline} Shop ${brand.name} at BAZZARO.`,
  };
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ brandName: string }>;
}) {
  const { brandName } = await params;
  const brand = await getBrandAsync(brandName);
  if (!brand) notFound();

  const brandProducts = await getProductsByBrandAsync(brand.slug);

  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Brands", href: "/brands/" }, { label: brand.name }]} />

      <div className="grid md:grid-cols-2 gap-10 items-center mt-8 mb-16">
        <PlaceholderImage label={brand.name} tone="black" aspect="landscape" />
        <div>
          <SectionHeading eyebrow={brand.tagline} title={brand.name} />
          <p className="text-sm text-ink/60 mt-4 max-w-md">{brand.description}</p>
        </div>
      </div>

      <Reveal>
        <ProductGrid products={brandProducts} />
      </Reveal>
    </Container>
  );
}
