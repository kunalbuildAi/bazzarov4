import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { getCategoriesAsync } from "@/lib/data/categories";
import { getProductsByCategoryAsync } from "@/lib/data/products";
import { productImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Shop by Art Theme (₹600) | BAZZARO Studio",
  description:
    "Browse all BAZZARO Studio art tote collections — Canvas Totes, Botanical & Floral, Anime & Manga, and Graphic Prints. Heavyweight 100% cotton canvas at ₹600.",
};

const categoryFallbacks: Record<string, string> = {
  canvas: "/images/products/vintage-rose-tote.jpg",
  "botanical-floral": "/images/products/botanical-blush-tote.jpg",
  "anime-manga": "/images/products/anime-art-tote.jpg",
  "graphic-prints": "/images/products/penguin-parade-tote.jpg",
};

export default async function CategoriesPage() {
  const categories = await getCategoriesAsync();

  // Resolve real photography and product counts for each category
  const categoryData = await Promise.all(
    categories.map(async (cat) => {
      const prods = await getProductsByCategoryAsync(cat.slug);
      const firstImg = prods[0] ? productImage(prods[0].slug) : null;
      const imageSrc =
        firstImg ?? categoryFallbacks[cat.slug] ?? "/images/products/botanical-blush-tote.jpg";
      return {
        ...cat,
        imageSrc,
        productCount: prods.length,
      };
    })
  );

  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Categories" }]} />
      <SectionHeading
        eyebrow="Curated Themes"
        title="Shop by Art Theme"
        description="Every studio collection at BAZZARO, crafted in 100% heavyweight cotton canvas at ₹600 with free delivery."
        className="mt-6 mb-10"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {categoryData.map((category, i) => (
          <Reveal key={category.slug} delay={i * 80}>
            <Link href={`/category/${category.slug}/`} className="group block">
              <div className="relative w-full aspect-[2/3] rounded-brand overflow-hidden bg-ink/5 border border-ink/10 shadow-[0_4px_20px_rgba(20,18,15,0.05)]">
                <Image
                  src={category.imageSrc}
                  alt={category.name}
                  fill
                  priority={i < 2}
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                <div className="absolute top-3 left-3">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-cream bg-ink/75 backdrop-blur-sm px-2.5 py-1 rounded-full border border-cream/15">
                    {category.productCount} Designs · ₹600
                  </span>
                </div>

                <div className="absolute bottom-4 inset-x-4 flex items-end justify-between text-cream">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-cream/70 block mb-0.5">
                      Theme
                    </span>
                    <h2 className="font-display text-2xl tracking-wide leading-tight">
                      {category.name}
                    </h2>
                  </div>
                  <span className="text-[11px] uppercase tracking-widest-plus text-cream/90 group-hover:text-cream underline underline-offset-4 decoration-cream/40 transition-colors">
                    Explore
                  </span>
                </div>
              </div>

              <p className="mt-3 text-xs text-ink/70 line-clamp-2 leading-relaxed">
                {category.description}
              </p>
            </Link>
          </Reveal>
        ))}
      </div>

      <div className="border-t border-ink/15 pt-12 grid md:grid-cols-2 gap-6">
        {categoryData.map((category) => (
          <div key={category.slug} className="p-6 rounded-brand bg-cream/30 border border-ink/10">
            <div className="flex items-baseline justify-between mb-2">
              <Link
                href={`/category/${category.slug}/`}
                className="font-display text-2xl hover:text-red transition-colors"
              >
                {category.name}
              </Link>
              <span className="text-[10px] font-mono tracking-wider text-ink/50 uppercase">
                {category.productCount} Items
              </span>
            </div>
            <p className="text-xs text-ink/65 mb-4 leading-relaxed">{category.description}</p>
            <ul className="grid grid-cols-2 gap-y-2 text-sm">
              {category.subCategories.map((sub) => (
                <li key={sub.slug}>
                  <Link
                    href={`/category/${category.slug}/${sub.slug}/`}
                    className="text-ink/80 hover:text-red transition-colors flex items-center gap-1.5"
                  >
                    <span className="size-1 rounded-full bg-red" />
                    <span>{sub.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Container>
  );
}
