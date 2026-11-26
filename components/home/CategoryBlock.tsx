import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ui/ProductCard";
import type { Product } from "@/lib/types";

interface CategoryBlockProps {
  id: string;
  title: string;
  subtitle: string;
  banner: string;
  bannerAlt: string;
  /** CSS object-position for the banner crop. */
  bannerPosition?: string;
  href: string;
  products: Product[];
  images: Record<string, string>;
  limit?: number;
}

/** Full-bleed category banner, then the first products, then "View all". */
export function CategoryBlock({
  id,
  title,
  subtitle,
  banner,
  bannerAlt,
  bannerPosition = "50% 40%",
  href,
  products,
  images,
  limit = 4,
}: CategoryBlockProps) {
  const shown = products.slice(0, limit);
  if (shown.length === 0) return null;

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="w-full bg-canvas pt-10 md:pt-16">
      <Link
        href={href}
        className="group relative mx-2.5 block overflow-hidden sm:mx-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <div className="relative h-[58vw] max-h-[560px] min-h-[260px] sm:h-[42vw]">
          <Image
            src={banner}
            alt={bannerAlt}
            fill
            sizes="100vw"
            style={{ objectPosition: bannerPosition }}
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-ink/65 via-ink/15 to-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-white/70 sm:inset-4" />
          <div className="absolute bottom-6 left-6 right-6 text-white sm:bottom-10 sm:left-10">
            <h2 id={`${id}-title`} className="display text-[clamp(2.6rem,8vw,6.5rem)]">
              {title}
            </h2>
            <p className="mt-2 font-sans text-sm font-semibold sm:text-base">{subtitle}</p>
          </div>
        </div>
      </Link>

      <div className="mx-auto grid max-w-[1720px] grid-cols-2 gap-2.5 px-2.5 pt-3 sm:gap-4 sm:px-4 sm:pt-4 lg:grid-cols-4">
        {shown.map((product) => (
          <ProductCard key={product.slug} product={product} imageSrc={images[product.slug]} />
        ))}
      </div>

      <div className="py-6 text-center sm:py-8">
        <Link
          href={href}
          className="font-sans text-sm font-bold underline decoration-2 underline-offset-4 hover:text-brand"
        >
          View all {products.length}
        </Link>
      </div>
    </section>
  );
}
