import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/motion/Reveal";
import { getCollectionsAsync } from "@/lib/data/collections";
import { productImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Curated Collections (₹600) | BAZZARO Studio",
  description: "Seasonal and curated edits from BAZZARO, updated throughout the year.",
};

const collectionFallbacks: Record<string, string> = {
  "new-in": "/images/products/botanical-blush-tote.jpg",
  "best-sellers": "/images/products/rosa-floral-tote.jpg",
  "everyday-essentials": "/images/products/classic-canvas-mockup-tote.jpg",
  "weekend-travel": "/images/products/artists-canvas-mockup-tote.jpg",
  workwear: "/images/products/hogwarts-white-tote.jpg",
  minimalist: "/images/products/wildflower-tote.jpg",
  "earth-tones": "/images/products/rustic-bloom-tote.jpg",
};

export default async function CollectionsPage() {
  const collections = await getCollectionsAsync();

  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Collections" }]} />
      <SectionHeading
        eyebrow="Curated"
        title="Collections"
        description="Seasonal and use-case edits, pulled from across the catalogue at ₹600 flat."
        className="mt-6 mb-10"
      />

      <div className="grid md:grid-cols-2 gap-6">
        {collections.map((collection, i) => {
          const firstSlug = collection.productSlugs[0];
          const realSrc =
            (firstSlug ? productImage(firstSlug) : null) ??
            collectionFallbacks[collection.slug] ??
            "/images/products/botanical-blush-tote.jpg";

          return (
            <Reveal key={collection.slug} delay={(i % 2) * 80}>
              <Link href={`/collection/${collection.slug}/`} className="group block">
                <PlaceholderImage
                  label={collection.name}
                  tone={i % 2 === 0 ? "cream" : "black"}
                  aspect="landscape"
                  src={realSrc}
                  className="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <h2 className="font-display text-2xl mt-4 group-hover:text-red transition-colors">
                  {collection.name}
                </h2>
                <p className="text-sm text-ink/60 mt-2 max-w-md">{collection.description}</p>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Container>
  );
}
