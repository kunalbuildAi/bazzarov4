import Link from "next/link";
import { ProductCard } from "@/components/ui/ProductCard";
import type { Product } from "@/lib/types";

interface ProductShelfProps {
  id?: string;
  title: string;
  /** Total pieces in this range, shown on the link. */
  total: number;
  href: string;
  products: Product[];
  /** Server-resolved image per slug, so cards show the right photograph. */
  images: Record<string, string>;
  limit?: number;
}

/** A titled product rail: big heading, the grid, then "View all". */
export function ProductShelf({
  id,
  title,
  href,
  products,
  images,
  limit = 8,
}: ProductShelfProps) {
  const shown = products.slice(0, limit);
  if (shown.length === 0) return null;
  const titleId = id ? `${id}-title` : undefined;

  return (
    <section id={id} aria-labelledby={titleId} className="w-full bg-canvas text-ink">
      <div className="mx-auto w-full max-w-[1720px] px-2.5 pt-10 sm:px-4 md:pt-16">
        <h2
          id={titleId}
          className="font-serif font-medium flex items-center gap-3 px-1.5 pb-5 text-[clamp(2rem,4.4vw,3.5rem)] sm:pb-7"
        >
          {title}
        </h2>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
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
      </div>
    </section>
  );
}
