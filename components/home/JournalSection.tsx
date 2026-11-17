import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import { guides } from "@/lib/data/guides";

const GUIDE_IMAGES: Record<string, string> = {
  "how-to-style-a-tote-bag": "/images/products/botanical-blush-tote.jpg",
  "caring-for-canvas-totes": "/images/products/vintage-rose-tote.jpg",
  "caring-for-leather-totes": "/images/products/vintage-rose-tote.jpg",
  "choosing-the-right-tote-size": "/images/products/penguin-parade-tote.jpg",
};

export function JournalSection() {
  const latestGuides = guides.slice(0, 3);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
      {latestGuides.map((guide) => (
        <article
          key={guide.slug}
          className="group flex flex-col justify-between border border-ink/15 bg-cream hover:border-ink rounded-brand overflow-hidden transition-all duration-300 hover:shadow-lg"
        >
          <div>
            {/* Guide image banner */}
            <Link
              href={`/guide/${guide.slug}/`}
              className="relative aspect-[16/10] w-full block overflow-hidden bg-cream-dark"
              aria-label={`Read story: ${guide.title}`}
            >
              <Image
                src={GUIDE_IMAGES[guide.slug] ?? "/images/hero/tote-considered.jpg"}
                alt={guide.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-cream/95 backdrop-blur-md px-3 py-1 text-micro font-medium tracking-widest uppercase text-ink shadow-xs">
                {guide.category}
              </span>
            </Link>

            <div className="p-6">
              <div className="flex items-center gap-2 text-[11px] text-ink/50 mb-2.5 font-sans tabular-nums">
                <Clock size={12} className="text-red" />
                <span>{guide.readTime}</span>
                <span>·</span>
                <span>Atelier Journal</span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl text-ink leading-snug group-hover:text-red transition-colors">
                <Link href={`/guide/${guide.slug}/`}>
                  {guide.title}
                </Link>
              </h3>

              <p className="text-xs sm:text-[13px] text-ink/70 mt-3 line-clamp-3 leading-relaxed">
                {guide.excerpt}
              </p>
            </div>
          </div>

          <div className="px-6 pb-6 pt-2">
            <Link
              href={`/guide/${guide.slug}/`}
              className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest-plus text-ink group-hover:text-red transition-colors link-underline"
            >
              <span>Read article</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

