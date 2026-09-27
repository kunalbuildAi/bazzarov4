import Image from "next/image";
import { Star, CheckCircle, Camera } from "lucide-react";

interface Testimonial {
  quote: string;
  author: string;
  location: string;
  product: string;
  rating: number;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "The botanical blush print is stunning and the canvas is seriously thick and durable. Fits my MacBook Pro, notebooks, and gym bottle with zero sag. Easily the best ₹600 I've spent.",
    author: "Aanya Sharma",
    location: "Mumbai, India",
    product: "Botanical Canvas Tote",
    rating: 5,
  },
  {
    quote:
      "I carry the Anime Art Tote every single day to university. The linework is crisp and hasn't faded at all after multiple machine washes. People stop me to ask where I got it!",
    author: "Rohan Mehra",
    location: "Bengaluru, India",
    product: "Anime Art Tote",
    rating: 5,
  },
  {
    quote:
      "The Penguin Parade tote brings a smile everywhere I go. 100% natural cotton canvas, reinforced cross-stitched handles, and zero plastic packaging. Wonderful studio craftsmanship.",
    author: "Priya Nair",
    location: "New Delhi, India",
    product: "Penguin Parade Tote",
    rating: 5,
  },
];

const UGC_PHOTOS = [
  {
    image: "/images/products/botanical-blush-tote.jpg",
    handle: "@aanya.studio",
    bag: "Botanical Canvas Tote",
  },
  {
    image: "/images/products/anime-art-tote.jpg",
    handle: "@rohan_creative",
    bag: "Anime Art Tote",
  },
  {
    image: "/images/products/penguin-parade-tote.jpg",
    handle: "@priya_daily",
    bag: "Penguin Parade Tote",
  },
  {
    image: "/images/products/vintage-rose-tote.jpg",
    handle: "@artisan_carry",
    bag: "Vintage Rose Tote",
  },
];

export function TestimonialsUgc() {
  return (
    <div className="space-y-12 sm:space-y-16">
      {/* 3 Editorial Reviews */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.author}
            className="flex flex-col justify-between p-6 sm:p-8 border border-ink/15 bg-cream-dark/25 rounded-sm relative"
          >
            <div>
              {/* Star Rating */}
              <div className="flex items-center gap-1 text-red mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm sm:text-[15px] leading-relaxed text-ink/80 italic font-serif">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>

            {/* Author Footer */}
            <div className="mt-8 pt-4 border-t border-ink/10 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-base text-ink font-semibold">
                    {t.author}
                  </span>
                  <CheckCircle size={13} className="text-red fill-cream" />
                </div>
                <p className="text-[11px] text-ink/50 uppercase tracking-widest mt-0.5">
                  {t.location}
                </p>
              </div>

              <span className="text-[10px] font-medium tracking-wide text-ink/60 bg-cream px-2.5 py-1 border border-ink/10 rounded-full">
                {t.product}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* UGC / Instagram Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Camera size={16} className="text-red" />
            <span className="text-[11px] uppercase tracking-widest-plus text-ink font-medium">
              Seen in the wild · #BazzaroCarry
            </span>
          </div>
          <span className="text-[11px] text-ink/50 hidden sm:inline-block">
            Tag @bazzaro to be featured
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {UGC_PHOTOS.map((ugc, i) => (
            <div
              key={i}
              className="group relative aspect-square overflow-hidden rounded-sm bg-cream-dark border border-ink/15"
            >
              <Image
                src={ugc.image}
                alt={`${ugc.bag} carried by ${ugc.handle}`}
                fill
                unoptimized
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-cream">
                <span className="text-xs font-medium tracking-tight">{ugc.handle}</span>
                <span className="text-[10px] text-cream/70 uppercase tracking-wider">{ugc.bag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
