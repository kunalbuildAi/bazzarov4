import Link from "next/link";
import { getCategoriesAsync } from "@/lib/data/categories";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

const categoryImageMap: Record<string, string> = {
  canvas: "/images/products/vintage-rose-tote.jpg",
  "botanical-floral": "/images/products/botanical-blush-tote.jpg",
  "anime-manga": "/images/products/classic-canvas-mockup-tote.jpg",
  "graphic-prints": "/images/products/penguin-parade-tote.jpg",
};

export async function CategoryTiles() {
  const categories = await getCategoriesAsync();
  const [featured, ...rest] = categories;

  return (
    <div className="space-y-4 md:space-y-6">
      <Link href={`/category/${featured.slug}/`} className="group block">
        <PlaceholderImage
          label={featured.name}
          tone="black"
          aspect="landscape"
          src={categoryImageMap[featured.slug]}
          className="md:!aspect-[21/9] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
        <div className="mt-3 flex items-center justify-between">
          <span className="font-display text-2xl md:text-3xl">{featured.name}</span>
          <span className="text-[11px] uppercase tracking-widest-plus text-ink/60 group-hover:text-red transition-colors">
            Shop
          </span>
        </div>
      </Link>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
        {rest.map((category, i) => (
          <Link
            key={category.slug}
            href={`/category/${category.slug}/`}
            className="group block"
          >
            <PlaceholderImage
              label={category.name}
              tone={i % 2 === 0 ? "cream" : "black"}
              aspect="portrait"
              src={categoryImageMap[category.slug]}
              className="transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="mt-3 flex items-center justify-between">
              <span className="font-display text-base md:text-lg">{category.name}</span>
              <span className="text-[11px] uppercase tracking-widest-plus text-ink/60 group-hover:text-red transition-colors">
                Shop
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
