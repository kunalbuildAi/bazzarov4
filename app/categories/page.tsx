import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/motion/Reveal";
import { getCategoriesAsync } from "@/lib/data/categories";

export const metadata: Metadata = {
  title: "Shop by Art Theme (₹600)",
  description:
    "Browse all BAZZARO Studio art tote collections — Canvas Totes, Botanical & Floral, Anime & Manga, and Graphic Prints.",
};

export default async function CategoriesPage() {
  const categories = await getCategoriesAsync();
  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Categories" }]} />
      <SectionHeading
        eyebrow="Browse"
        title="Shop by Art Theme"
        description="Every studio collection at BAZZARO, crafted in 100% heavyweight cotton canvas at ₹600."
        className="mt-6 mb-10"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16">
        {categories.map((category, i) => (
          <Reveal key={category.slug} delay={i * 80}>
            <Link href={`/category/${category.slug}/`} className="group block">
              <PlaceholderImage
                label={category.name}
                tone={i % 2 === 0 ? "cream" : "black"}
                aspect="portrait"
                className="transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="mt-3 flex items-center justify-between">
                <span className="font-display text-lg">{category.name}</span>
                <span className="text-[11px] uppercase tracking-widest-plus text-ink/60 group-hover:text-red transition-colors">
                  Shop
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
        {categories.map((category) => (
          <div key={category.slug}>
            <Link
              href={`/category/${category.slug}/`}
              className="font-display text-2xl hover:text-red transition-colors"
            >
              {category.name}
            </Link>
            <ul className="mt-4 grid grid-cols-2 gap-y-2">
              {category.subCategories.map((sub) => (
                <li key={sub.slug}>
                  <Link
                    href={`/category/${category.slug}/${sub.slug}/`}
                    className="text-sm text-ink/70 hover:text-red transition-colors"
                  >
                    {sub.name}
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
