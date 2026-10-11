import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { Category } from "@/lib/types";

export interface CategoryCardData extends Category {
  imageSrc: string;
  productCount: number;
}

export function CategoriesPageView({
  categoryData,
}: {
  categoryData: CategoryCardData[];
}) {
  return (
    <div className="w-full bg-canvas text-ink py-10 md:py-16">
      <Container>
        <Breadcrumbs items={[{ label: "Categories" }]} />
        <SectionHeading
          eyebrow="Departments &amp; Themes"
          title="ATELIER DIRECTORY"
          description="Objects for everyday expression. Sculpted in liquid vermeil, crafted with stillness and tactile warmth."
          className="mt-6 mb-12"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
          {categoryData.map((category, i) => (
            <Reveal key={category.slug} delay={i * 80}>
              <Link href={`/category/${category.slug}/`} className="editorial-tile group block">
                <div className="editorial-img-container aspect-[3/4] relative w-full border border-line shadow-xs">
                  <Image
                    src={category.imageSrc}
                    alt={category.name}
                    fill
                    priority={i < 2}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="editorial-img object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B211B]/80 via-[#2B211B]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  <div className="absolute top-3 left-3 z-10">
                    <span className="micro-label text-[9px] text-ivory bg-[#2B211B]/80 backdrop-blur-sm px-2.5 py-1 border border-white/10">
                      Vol. {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="absolute bottom-4 inset-x-4 flex items-end justify-between text-ivory z-10">
                    <div>
                      <span className="micro-label text-[9px] text-ivory/60 block mb-1">
                        Department
                      </span>
                      <h2 className="serif-display text-xl sm:text-2xl tracking-wide leading-tight group-hover:text-brand-champagne transition-colors">
                        {category.name}
                      </h2>
                    </div>
                    <span className="micro-label text-ivory/90 group-hover:text-white transition-colors">
                      →
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-xs text-muted font-light line-clamp-2 leading-relaxed">
                  {category.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="border-t border-line/60 pt-12 grid md:grid-cols-2 gap-6 lg:gap-8">
          {categoryData.map((category) => (
            <div key={category.slug} className="p-6 md:p-8 bg-surface border border-line">
              <div className="flex items-baseline justify-between mb-2">
                <Link
                  href={`/category/${category.slug}/`}
                  className="serif-display text-2xl text-ink hover:text-brand-cocoa transition-colors"
                >
                  {category.name}
                </Link>
                <span className="micro-label text-muted/70">
                  {category.productCount} Objects
                </span>
              </div>
              <p className="text-sm text-muted font-light mb-5 leading-relaxed">{category.description}</p>
              <ul className="grid grid-cols-2 gap-y-2.5 text-xs">
                {category.subCategories.map((sub) => (
                  <li key={sub.slug}>
                    <Link
                      href={`/category/${category.slug}/${sub.slug}/`}
                      className="text-ink/80 hover:text-brand-cocoa transition-colors flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-caramel/70" />
                      <span>{sub.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
