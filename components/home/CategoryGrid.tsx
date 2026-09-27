import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface CategoryCard {
  title: string;
  href: string;
  description: string;
  image: string;
  itemCount: string;
}

const CATEGORIES: CategoryCard[] = [
  {
    title: "Botanical & Floral",
    href: "/category/botanical-floral/",
    description: "Vintage botanical studies, rose illustrations, and loose wildflower meadows.",
    image: "/images/products/botanical-blush-tote.jpg",
    itemCount: "6 Art Totes · ₹600",
  },
  {
    title: "Anime & Manga",
    href: "/category/anime-manga/",
    description: "Dynamic storyboard sketches, manga panels, and bold Japanese anime art.",
    image: "/images/products/anime-art-tote.jpg",
    itemCount: "4 Art Totes · ₹600",
  },
  {
    title: "Graphic & Illustrated",
    href: "/category/graphic-prints/",
    description: "Playful penguin parades, chemistry art, and mindful statement prints.",
    image: "/images/products/penguin-parade-tote.jpg",
    itemCount: "7 Art Totes · ₹600",
  },
  {
    title: "Studio Classics",
    href: "/category/canvas/",
    description: "100% heavyweight cotton canvas screenprinted with studio artwork.",
    image: "/images/products/vintage-rose-tote.jpg",
    itemCount: "17 Art Totes · ₹600",
  },
  {
    title: "New In",
    href: "/collection/new-in/",
    description: "Fresh studio screenprints hot off our printmaking tables.",
    image: "/images/products/rosa-floral-tote.jpg",
    itemCount: "Fresh Drops · ₹600",
  },
  {
    title: "Best Sellers",
    href: "/collections/best-sellers/",
    description: "Community-favorite carries loved for daily errands, campus, and work.",
    image: "/images/products/rustic-bloom-tote.jpg",
    itemCount: "Top Rated · ₹600",
  },
];

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {CATEGORIES.map((cat) => (
        <Link
          key={cat.title}
          href={cat.href}
          className="group relative flex flex-col overflow-hidden border border-ink/15 bg-cream-dark/30 rounded-sm transition-all duration-500 hover:border-ink hover:shadow-lg"
          aria-label={`Shop ${cat.title} category`}
        >
          {/* Image Container with Hover Scale */}
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream-dark">
            <Image
              src={cat.image}
              alt={`${cat.title} category showcase - ${cat.description}`}
              fill
              unoptimized
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Dark gradient for text legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent transition-opacity duration-300 group-hover:from-ink/85" />

            {/* Pill badge top right */}
            <span className="absolute top-4 right-4 rounded-full bg-cream/90 backdrop-blur-md px-3 py-1 text-[10px] font-medium tracking-wide text-ink border border-cream shadow-sm">
              {cat.itemCount}
            </span>

            {/* Text Overlay Bottom */}
            <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-2xl sm:text-3xl text-cream tracking-tight group-hover:text-cream transition-colors">
                  {cat.title}
                </h3>
                <span className="flex size-9 items-center justify-center rounded-full bg-cream/20 backdrop-blur-md text-cream transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:bg-red group-hover:text-cream">
                  <ArrowUpRight size={17} strokeWidth={2} />
                </span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-cream/80 line-clamp-2 leading-relaxed">
                {cat.description}
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
