import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface CategoryCard {
  title: string;
  subtitle: string;
  href: string;
  description: string;
  image: string;
  itemCount: string;
  badge: string;
  isFeatured?: boolean;
}

const CATEGORIES: CategoryCard[] = [
  {
    title: "Botanical & Floral",
    subtitle: "Archive Florals & Wildflowers",
    href: "/category/botanical-floral/",
    description: "Vintage botanical studies, muted garden roses, and delicate wildflower illustrations printed on ecru cotton.",
    image: "/images/products/botanical-blush-tote.jpg",
    itemCount: "6 Editions",
    badge: "Bestselling Series",
    isFeatured: true,
  },
  {
    title: "Architectural & Studio",
    subtitle: "Heavyweight Utility Carry",
    href: "/category/anime-manga/",
    description: "Structured cotton duck totes, clean geometric studies, and laptop utility carryalls for studio days and commutes.",
    image: "/images/products/classic-canvas-mockup-tote.jpg",
    itemCount: "4 Editions",
    badge: "Studio Edition",
    isFeatured: true,
  },
  {
    title: "Graphic & Illustrated",
    subtitle: "Mindful Statements & Whimsy",
    href: "/category/graphic-prints/",
    description: "Playful penguin parades, chemistry motifs, and mindful affirmations that bring warmth to everyday commutes.",
    image: "/images/products/penguin-parade-tote.jpg",
    itemCount: "7 Editions",
    badge: "Community Favorite",
  },
  {
    title: "Studio Classics",
    subtitle: "Heavyweight 16oz Cotton Canvas",
    href: "/category/canvas/",
    description: "Our signature natural ecru canvas tote engineered with reinforced box-X drop handles and roomy 38 × 40 cm volume.",
    image: "/images/products/vintage-rose-tote.jpg",
    itemCount: "17 Editions",
    badge: "Everyday Core",
  },
  {
    title: "Fresh Releases",
    subtitle: "New Screenprints Off The Table",
    href: "/collection/new-in/",
    description: "Limited studio batch print runs, seasonal botanical experiments, and freshly pressed artist editions.",
    image: "/images/products/rosa-floral-tote.jpg",
    itemCount: "Fresh Batch",
    badge: "New Editions",
  },
  {
    title: "Curated Edits",
    subtitle: "Art Prints for Work & Gallery Days",
    href: "/collections/best-sellers/",
    description: "The most celebrated designs carried by our community across art galleries, farmers markets, and studios.",
    image: "/images/products/rustic-bloom-tote.jpg",
    itemCount: "Top Rated",
    badge: "Verified 4.9★",
  },
];

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {CATEGORIES.map((cat, idx) => (
        <Link
          key={cat.title}
          href={cat.href}
          className="group relative flex flex-col justify-between overflow-hidden border border-ink/15 bg-cream hover:border-ink rounded-brand transition-all duration-500 hover:shadow-xl"
          aria-label={`Shop ${cat.title} category`}
        >
          {/* Image Showcase */}
          <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden bg-ink/5">
            <Image
              src={cat.image}
              alt={`${cat.title} — ${cat.description}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/15 to-transparent pointer-events-none" />

            {/* Top Badges */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
              <span className="inline-flex items-center gap-1 rounded-full bg-cream/95 backdrop-blur-md px-3 py-1 text-micro font-medium tracking-wide text-ink border border-cream shadow-xs">
                {cat.badge}
              </span>
              <span className="rounded-full bg-ink/75 backdrop-blur-md px-2.5 py-1 text-micro font-sans tabular-nums font-medium tracking-wide text-cream border border-cream/20 shadow-xs">
                ₹600
              </span>
            </div>

            {/* Bottom floating edition pill */}
            <div className="absolute bottom-3 left-4 text-cream/90 text-micro font-sans tabular-nums tracking-widest uppercase">
              {cat.itemCount}
            </div>
          </div>

          {/* Editorial Content Card */}
          <div className="flex flex-col justify-between flex-1 p-5 sm:p-6 bg-cream border-t border-ink/10">
            <div>
              <span className="text-micro uppercase tracking-[0.2em] font-medium text-red block">
                {cat.subtitle}
              </span>
              <div className="flex items-center justify-between gap-3 mt-1.5">
                <h3 className="font-serif text-2xl text-ink tracking-tight group-hover:text-red transition-colors">
                  {cat.title}
                </h3>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink/5 text-ink transition-all duration-300 group-hover:bg-red group-hover:text-cream group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={15} strokeWidth={2} />
                </span>
              </div>
              <p className="mt-2.5 text-xs sm:text-[13px] text-ink/70 leading-relaxed line-clamp-2">
                {cat.description}
              </p>
            </div>

            {/* Bottom atelier strip */}
            <div className="mt-5 pt-3.5 border-t border-ink/10 flex items-center justify-between text-micro text-ink/60 uppercase tracking-widest font-medium">
              <span>100% Cotton Canvas</span>
              <span className="text-ink font-semibold group-hover:text-red transition-colors">
                Explore Edits →
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

