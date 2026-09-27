import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/motion/Reveal";
import { getBrandsAsync } from "@/lib/data/brands";
import { productImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Brands | BAZZARO Studio",
  description: "Discover the brands stocked at BAZZARO, including our in-house label.",
};

export default async function BrandsPage() {
  const brands = await getBrandsAsync();
  const defaultBrandImg =
    productImage("botanical-blush-tote") ?? "/images/products/botanical-blush-tote.jpg";

  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Brands" }]} />
      <SectionHeading
        eyebrow="Directory"
        title="Brands"
        description="A small, considered edit of labels — featuring our in-house BAZZARO Studio."
        className="mt-6 mb-10"
      />

      <div className="grid md:grid-cols-2 gap-6">
        {brands.map((brand, i) => (
          <Reveal key={brand.slug} delay={i * 80}>
            <Link href={`/brand/${brand.slug}/`} className="group flex gap-5 items-center">
              <PlaceholderImage
                label={brand.name}
                tone={i % 2 === 0 ? "cream" : "black"}
                aspect="square"
                src={defaultBrandImg}
                className="w-32 shrink-0 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div>
                <h2 className="font-display text-2xl group-hover:text-red transition-colors">
                  {brand.name}
                </h2>
                <p className="text-sm text-ink/60 mt-2">{brand.tagline}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
