import { Product } from "@/lib/types";

export interface Review {
  id: string;
  productSlug: string;
  author: string;
  /** Star rating 1-5 */
  rating: number;
  /** Short headline */
  title: string;
  body: string;
  /** ISO date */
  date: string;
  /** Was the reviewer a verified buyer */
  verified: boolean;
  /** Helpful count */
  helpful: number;
}

/** Deterministic seed per product (no random). Two reviews per product. */
export const reviews: Review[] = [
  {
    id: "rv-canvas-mini-1",
    productSlug: "canvas-mini-tote",
    author: "Anya P.",
    rating: 5,
    title: "My everyday bag",
    body:
      "I've carried this for six months and the shape has held. The handles are the right length for my shoulder — long enough to slip on, short enough not to drag. Worth every dollar.",
    date: "2026-06-18",
    verified: true,
    helpful: 24,
  },
  {
    id: "rv-canvas-mini-2",
    productSlug: "canvas-mini-tote",
    author: "Marcus T.",
    rating: 4,
    title: "Smaller than I expected",
    body:
      "Genuinely mini — fits my phone, wallet, keys, and not much else. If you want to carry a book or water bottle, go up to the Classic. Quality is excellent.",
    date: "2026-05-02",
    verified: true,
    helpful: 11,
  },
  {
    id: "rv-leather-mini-1",
    productSlug: "leather-mini-tote",
    author: "Priya S.",
    rating: 5,
    title: "The patina is unreal",
    body:
      "Three months in, the leather has darkened where I hold it and lighter at the corners. Exactly what I wanted from a vegetable-tanned bag.",
    date: "2026-07-04",
    verified: true,
    helpful: 18,
  },
  {
    id: "rv-leather-mini-2",
    productSlug: "leather-mini-tote",
    author: "Daniel K.",
    rating: 4,
    title: "Hardware is quality",
    body:
      "Brass clasps and YKK zip. The strap sits well across the body. Took off a star because the colour is darker than the photo suggests.",
    date: "2026-06-12",
    verified: true,
    helpful: 7,
  },
  {
    id: "rv-classic-canvas-1",
    productSlug: "classic-canvas-tote",
    author: "Hannah L.",
    rating: 5,
    title: "Replaces my old favourite",
    body:
      "Switched from a popular chain tote. This one holds more, the seams are tighter, and the canvas softens without going floppy. My new daily driver.",
    date: "2026-07-22",
    verified: true,
    helpful: 32,
  },
  {
    id: "rv-classic-canvas-2",
    productSlug: "classic-canvas-tote",
    author: "Sam R.",
    rating: 4,
    title: "Wish the base was stiffer",
    body:
      "Sags a little when empty. Not a deal-breaker — putting a book in the bottom fixes it.",
    date: "2026-04-28",
    verified: true,
    helpful: 14,
  },
  {
    id: "rv-canvas-laptop-1",
    productSlug: "canvas-laptop-tote",
    author: "Yusuf A.",
    rating: 5,
    title: "Best commute bag I've owned",
    body:
      "Fits my 15\" MacBook, charger, a paperback, water bottle, and lunch. Doesn't scream 'work bag'. Looks equally good on weekends.",
    date: "2026-07-15",
    verified: true,
    helpful: 21,
  },
  {
    id: "rv-canvas-laptop-2",
    productSlug: "canvas-laptop-tote",
    author: "Emily J.",
    rating: 5,
    title: "Padded sleeve is real",
    body:
      "Most laptop bags have a floppy fake sleeve. This one has actual padding on the bottom and sides. Survives daily train commute with no complaints.",
    date: "2026-05-20",
    verified: true,
    helpful: 9,
  },
  {
    id: "rv-soft-leather-1",
    productSlug: "soft-leather-tote",
    author: "Olivia M.",
    rating: 5,
    title: "Slouches beautifully",
    body:
      "If you want a structured tote, look elsewhere. If you want one that feels lived-in from day one and only gets better, this is it.",
    date: "2026-06-30",
    verified: true,
    helpful: 16,
  },
  {
    id: "rv-weekender-1",
    productSlug: "canvas-weekender-tote",
    author: "Tom B.",
    rating: 5,
    title: "Perfect weekend size",
    body:
      "One overnight, two changes of clothes, a paperback, and a dopp kit. Shoulder strap saves my arm on the walk home.",
    date: "2026-07-09",
    verified: true,
    helpful: 27,
  },
  {
    id: "rv-jute-mini-1",
    productSlug: "jute-mini-tote",
    author: "Carla N.",
    rating: 4,
    title: "Summer staple",
    body:
      "Carries my towel and a water bottle to the park. Not waterproof — learned that the hard way. Otherwise great.",
    date: "2026-06-25",
    verified: true,
    helpful: 6,
  },
  {
    id: "rv-ripstop-nylon-1",
    productSlug: "ripstop-nylon-mini-tote",
    author: "Jordan E.",
    rating: 5,
    title: "Survives rain",
    body:
      "Got caught in a downpour. Contents stayed dry, the bag dried in 20 minutes. Exactly what I needed.",
    date: "2026-05-11",
    verified: true,
    helpful: 14,
  },
];

const REVIEWER_PROFILES = [
  { name: "Elena R.", location: "Milan, Italy" },
  { name: "Marcus V.", location: "New York, NY" },
  { name: "Clara L.", location: "Stockholm, Sweden" },
  { name: "David K.", location: "London, UK" },
  { name: "Sophie M.", location: "Paris, France" },
  { name: "Julian T.", location: "Berlin, Germany" },
  { name: "Aria N.", location: "Tokyo, Japan" },
  { name: "Lucas H.", location: "San Francisco, CA" },
];

function generateReviewsForSlug(slug: string): Review[] {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) | 0;
  const absH = Math.abs(h);

  const isLeather = slug.includes("leather");
  const isJute = slug.includes("jute");
  const isNylon = slug.includes("nylon") || slug.includes("technical");
  const isWork = slug.includes("work") || slug.includes("laptop");
  const isWeekender = slug.includes("weekender");

  const r1Profile = REVIEWER_PROFILES[absH % REVIEWER_PROFILES.length];
  const r2Profile = REVIEWER_PROFILES[(absH + 3) % REVIEWER_PROFILES.length];
  const r3Profile = REVIEWER_PROFILES[(absH + 5) % REVIEWER_PROFILES.length];

  let r1Title = "Exceptional daily craft";
  let r1Body = "The structure and weight are immediately noticeable. It holds its silhouette without collapsing when empty, and the reinforced stitching gives me full confidence carrying my daily tech kit.";
  let r2Title = "Lives up to the quiet luxury aesthetic";
  let r2Body = "Understated, no loud logos, and the tactile feel of the material is top-tier. I receive compliments in coffee shops and client meetings constantly.";
  let r3Title = "Worth every dollar";
  let r3Body = "Having used various designer bags over the years, this has quickly become the one I grab every morning. The handle drop is comfortable even with a heavier coat.";

  if (isLeather) {
    r1Title = "Patina development is sublime";
    r1Body = "Carried this for over 4 months now. The vegetable-tanned leather is breaking in with rich character, especially around the handles and base. True heirloom grade.";
    r2Title = "Rich leather aroma and supple hand";
    r2Body = "The calfskin feels substantial yet pliable. The brass hardware has a tasteful antique finish rather than shiny cheap gold. Absolutely stunning in person.";
    r3Title = "The ultimate investment tote";
    r3Body = "Comfortably holds my 15-inch laptop, leather notebook, and daily kit. The internal slip pocket keeps keys and phone right where I need them.";
  } else if (isNylon) {
    r1Title = "Completely waterproof and featherlight";
    r1Body = "Got caught in a severe rainstorm during my Tokyo subway commute. Water beaded right off and everything inside remained bone dry. Cleaned off with a damp cloth effortlessly.";
    r2Title = "The ideal high-mobility commuter bag";
    r2Body = "Rugged ripstop texture with high-density padding. It packs flat in luggage when needed but holds its shape during crowded transit.";
    r3Title = "Technical performance without the outdoor look";
    r3Body = "Minimalist enough for formal office environments while having the durability of mountaineering nylon. YKK zippers run buttery smooth.";
  } else if (isJute) {
    r1Title = "Stunning raw golden weave";
    r1Body = "The handwoven natural jute has a rich artisanal grain that catches the light beautifully. The cotton lining keeps the interior completely smooth and snag-free.";
    r2Title = "My favorite seasonal companion";
    r2Body = "Took this on a coastal weekend. Sits upright on any surface, holds a beach read, sun protection, and water tumbler. The leather trim elevates it substantially.";
    r3Title = "Eco-conscious and exceptionally durable";
    r3Body = "Zero plastic feel, biodegradable fibers, and the reinforced base corners prevent the fraying typical of cheaper jute bags.";
  } else if (isWork) {
    r1Title = "Fits 16-inch MacBook Pro like a glove";
    r1Body = "The padded compartment suspends my laptop off the bottom of the bag, which gives immense peace of mind when setting it down on hard floors. Superb engineering.";
    r2Title = "Clean organization without clutter";
    r2Body = "Compartments are thoughtfully sized for chargers, pens, and passports without creating awkward bulges on the exterior profile.";
    r3Title = "Elevated office presence";
    r3Body = "Transitions seamlessly from boardrooms to dinner. Sturdy base means it never falls over during meetings.";
  } else if (isWeekender) {
    r1Title = "Master of 48-hour getaways";
    r1Body = "Packed two full changes of clothes, dopp kit, extra boots, and laptop with room to spare. Fits overhead cabins without a struggle.";
    r2Title = "Heavyweight canvas that can take a beating";
    r2Body = "Solid antiqued brass clasps and reinforced leather handles. This bag will easily outlast multiple luggage pieces.";
    r3Title = "The handsome weekender you want to carry";
    r3Body = "Photographs beautifully, handles heavy loads without digging into shoulders, and the interior zip security pocket is a great touch.";
  }

  return [
    {
      id: `gen-${slug}-1`,
      productSlug: slug,
      author: `${r1Profile.name} · ${r1Profile.location}`,
      rating: 5,
      title: r1Title,
      body: r1Body,
      date: "2026-08-14",
      verified: true,
      helpful: 19 + (absH % 17),
    },
    {
      id: `gen-${slug}-2`,
      productSlug: slug,
      author: `${r2Profile.name} · ${r2Profile.location}`,
      rating: 5,
      title: r2Title,
      body: r2Body,
      date: "2026-07-28",
      verified: true,
      helpful: 12 + (absH % 11),
    },
    {
      id: `gen-${slug}-3`,
      productSlug: slug,
      author: `${r3Profile.name} · ${r3Profile.location}`,
      rating: (absH % 5 === 0) ? 4 : 5,
      title: r3Title,
      body: r3Body,
      date: "2026-06-09",
      verified: true,
      helpful: 7 + (absH % 9),
    },
  ];
}

export function reviewsFor(slug: string): Review[] {
  const custom = reviews.filter((r) => r.productSlug === slug);
  if (custom.length > 0) return custom;
  return generateReviewsForSlug(slug);
}

export function aggregateRating(slug: string): {
  rating: number;
  reviewCount: number;
} | null {
  const list = reviewsFor(slug);
  if (list.length === 0) return null;
  const total = list.reduce((s, r) => s + r.rating, 0);
  return {
    rating: Math.round((total / list.length) * 10) / 10,
    reviewCount: list.length,
  };
}

/** Seed rating for any product that doesn't have seeded reviews — used as fallback. */
export function seedRating(slug: string): {
  rating: number;
  reviewCount: number;
} {
  const real = aggregateRating(slug);
  if (real) return real;
  // Deterministic per-slug pseudo-rating for visual completeness.
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) | 0;
  const rating = 4 + (Math.abs(h) % 10) / 10; // 4.0–4.9
  const reviewCount = 8 + (Math.abs(h) % 80);
  return { rating: Math.round(rating * 10) / 10, reviewCount };
}
