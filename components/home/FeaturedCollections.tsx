import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface CollectionCard {
  title: string;
  subtitle: string;
  href: string;
  description: string;
  image: string;
  badge: string;
}

const FEATURED_COLLECTIONS: CollectionCard[] = [
  {
    title: "Botanical Garden Series",
    subtitle: "Vintage Roses & Wildflowers",
    href: "/category/botanical-floral/",
    description: "Delicate hand-illustrated flora and botanical sketches screenprinted onto heavy cream cotton canvas.",
    image: "/images/products/botanical-blush-tote.jpg",
    badge: "₹600 Flat",
  },
  {
    title: "Anime & Manga Series",
    subtitle: "Storyboard & Illustrated Art",
    href: "/category/anime-manga/",
    description: "Dynamic manga panels, anime linework, and character sketches built for daily statement carry.",
    image: "/images/products/anime-art-tote.jpg",
    badge: "Studio Edition",
  },
  {
    title: "Mindful Statements",
    subtitle: "Words to Live & Carry By",
    href: "/category/graphic-prints/",
    description: "Minimalist typography, whimsical wildlife, and thoughtful affirmations on natural unbleached cotton.",
    image: "/images/products/be-kind-tote.jpg",
    badge: "Community Favorite",
  },
  {
    title: "Penguin Parade & Whimsical",
    subtitle: "Art That Brings a Smile",
    href: "/product/penguin-parade-tote/",
    description: "Playful illustrated animal prints with reinforced handles and spacious everyday volume.",
    image: "/images/products/penguin-parade-tote.jpg",
    badge: "Best Seller",
  },
];

export function FeaturedCollections() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
      {FEATURED_COLLECTIONS.map((col) => (
        <Link
          key={col.title}
          href={col.href}
          className="group relative flex flex-col overflow-hidden border border-ink/15 bg-cream-dark/20 rounded-sm transition-all duration-500 hover:border-ink hover:shadow-xl"
        >
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-ink">
            <Image
              src={col.image}
              alt={`${col.title} - ${col.description}`}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent pointer-events-none" />

            <span className="absolute top-4 left-4 rounded-full bg-cream/90 backdrop-blur-md px-3.5 py-1 text-[10px] font-medium tracking-wide text-ink border border-cream shadow-sm">
              {col.badge}
            </span>
          </div>

          <div className="flex flex-col justify-between flex-1 p-6 sm:p-8 bg-cream border-t border-ink/10">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-red">
                {col.subtitle}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-ink tracking-tight mt-1.5 group-hover:text-red transition-colors">
                {col.title}
              </h3>
              <p className="mt-3 text-sm text-ink/70 leading-relaxed max-w-lg">
                {col.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between pt-4 border-t border-ink/10">
              <span className="link-underline text-[11px] font-medium uppercase tracking-widest-plus text-ink group-hover:text-red transition-colors">
                Explore collection
              </span>
              <span className="flex size-8 items-center justify-center rounded-full bg-ink text-cream transition-transform duration-300 group-hover:bg-red group-hover:translate-x-1">
                <ArrowUpRight size={15} strokeWidth={2} />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
