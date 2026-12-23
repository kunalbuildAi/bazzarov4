import Link from "next/link";
import { ProductCard } from "@/components/ui/ProductCard";
import type { Product } from "@/lib/types";
import { isStudioPhoto } from "@/lib/productPhotos";

interface CategoryBlockProps {
  id: string;
  title: string;
  subtitle: string;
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
        <div className="relative grid min-h-[190px] items-stretch bg-ink text-ivory md:grid-cols-[1fr_250px] lg:grid-cols-[1fr_330px]">
          <div className="flex flex-col justify-center px-7 py-8 md:min-h-[235px] md:px-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-white/20" />
          <span className="micro-label text-ivory/65">BAZZARO · The edit</span>
          <h2 id={`${id}-title`} className="font-serif mt-2 text-[clamp(2.7rem,6vw,5rem)] leading-[1.06]">{title}</h2>
          <p className="mt-3 max-w-[55ch] text-sm leading-relaxed text-ivory/80 sm:text-base">{subtitle}</p>
          </div>
          {images[shown[0].slug] && <figure className="relative m-0 flex min-h-[180px] items-center justify-center bg-white">
            <img src={images[shown[0].slug]} alt={shown[0].primaryImageAlt ?? shown[0].name} width="1120" height="1493" loading="lazy" className="max-h-[260px] w-full object-contain" />
            {isStudioPhoto(images[shown[0].slug]) && <figcaption className="absolute bottom-2 left-2 rounded bg-white/90 px-2 py-1 text-[10px] text-muted">AI-assisted studio view</figcaption>}
          </figure>}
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
          Explore {title.toLowerCase()}
        </Link>
      </div>
    </section>
  );
}
