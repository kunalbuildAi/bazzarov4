import { MedusaContainer } from "@medusajs/framework";
import {
  ContainerRegistrationKeys,
  Modules,
  ProductStatus,
} from "@medusajs/framework/utils";
import {
  createProductCategoriesWorkflow,
  createCollectionsWorkflow,
  createProductTypesWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createInventoryLevelsWorkflow,
  deleteCollectionsWorkflow,
  deleteProductCategoriesWorkflow,
  deleteProductsWorkflow,
  deleteProductTypesWorkflow,
} from "@medusajs/medusa/core-flows";

// ---------------------------------------------------------------------------
// Catalog data (mirrors the Next.js storefront's lib/data/*.ts & sorted_products)
// Real products: 17 canvas art-print totes @ ₹600
// ---------------------------------------------------------------------------

const SIZES = ["Everyday"] as const;

const MATERIALS = [
  { slug: "canvas", name: "Canvas" },
];

const BRANDS = [
  { slug: "bazzaro-studio", name: "BAZZARO Studio" },
];

function sizeSlug(size: string) {
  return size.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-");
}

interface RawProduct {
  slug: string;
  title: string;
  material: string;
  size: (typeof SIZES)[number];
  brand: string;
  price: number;
  compareAt?: number;
  colors: string[];
  description: string;
  details: string[];
  metadata: Record<string, unknown>;
}

const PRODUCTS: RawProduct[] = [
  {
    "slug": "botanical-blush-tote",
    "title": "Botanical Canvas Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / Blush Floral"
    ],
    "description": "A soft blush floral print over heavyweight cream cotton canvas — an effortless everyday tote with an editorial art-studio feel.",
    "details": [
      "100% heavyweight cotton canvas",
      "38 × 40 × 14 cm",
      "Reinforced box-stitched handles (28 cm drop)",
      "Interior zip compartment and slip pocket",
      "Exclusive screen-printed botanical illustration",
      "Spot clean with mild soap"
    ],
    "metadata": {
      "material": "100% heavyweight cotton canvas",
      "dimensions": "38 × 40 × 14 cm",
      "seo_title": "Botanical Canvas Tote Bag (₹600) | Handprinted Studio Tote | BAZZARO",
      "seo_description": "Shop the Botanical Canvas Tote Bag by BAZZARO Studio for only ₹600. Made with 100% heavyweight cream cotton canvas with botanical blush artwork. Free shipping in India.",
      "keywords": "botanical canvas tote, floral tote bag, cotton canvas tote bag, cream tote bag, designer canvas tote 600 india",
      "canonical_url": "https://www.bazzaro.com/product/botanical-blush-tote/",
      "details": [
        "100% heavyweight cotton canvas",
        "38 × 40 × 14 cm",
        "Reinforced box-stitched handles (28 cm drop)",
        "Interior zip compartment and slip pocket",
        "Exclusive screen-printed botanical illustration",
        "Spot clean with mild soap"
      ]
    }
  },
  {
    "slug": "rosa-floral-tote",
    "title": "Rosa Floral Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / Rosa Vintage"
    ],
    "description": "Roses in muted vintage tones bloom across this roomy cream canvas tote, crafted for effortless daily carry and romantic charm.",
    "details": [
      "100% heavyweight cotton canvas",
      "38 × 40 × 14 cm",
      "Reinforced shoulder webbing straps",
      "Interior slip pocket for quick access",
      "Archival fade-resistant pigment print",
      "Spot clean only"
    ],
    "metadata": {
      "material": "100% heavyweight cotton canvas",
      "dimensions": "38 × 40 × 14 cm",
      "seo_title": "Rosa Floral Canvas Tote Bag (₹600) | Vintage Botanical Tote | BAZZARO",
      "seo_description": "The Rosa Floral Tote features heritage rose botanical illustration on premium ecru cotton canvas for ₹600. Generous 38x40cm volume. Order online at BAZZARO.",
      "keywords": "rosa floral tote, vintage rose tote bag, botanical tote bag, cotton canvas handbag 600, bazzaro studio tote",
      "canonical_url": "https://www.bazzaro.com/product/rosa-floral-tote/",
      "details": [
        "100% heavyweight cotton canvas",
        "38 × 40 × 14 cm",
        "Reinforced shoulder webbing straps",
        "Interior slip pocket for quick access",
        "Archival fade-resistant pigment print",
        "Spot clean only"
      ]
    }
  },
  {
    "slug": "vintage-rose-tote",
    "title": "Vintage Rose Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / Heritage Rose"
    ],
    "description": "A heritage rose print on heavyweight canvas gives this tote timeless, gallery-wall elegance with generous depth.",
    "details": [
      "100% heavyweight cotton canvas",
      "38 × 40 × 14 cm",
      "Wide gusset for laptops and notebooks",
      "Interior dual slip pockets",
      "Art print by BAZZARO Studio",
      "Spot clean only"
    ],
    "metadata": {
      "material": "100% heavyweight cotton canvas",
      "dimensions": "38 × 40 × 14 cm",
      "seo_title": "Vintage Rose Canvas Tote Bag (₹600) | Heritage Floral Bag | BAZZARO",
      "seo_description": "Shop the Vintage Rose Canvas Tote by BAZZARO Studio for ₹600. Archival rose print on heavy cotton duck with spacious interior. Handcrafted finish with pan-India delivery.",
      "keywords": "vintage rose tote bag, heritage canvas tote, printed tote bag india 600, aesthetic tote bag, bazzaro canvas tote",
      "canonical_url": "https://www.bazzaro.com/product/vintage-rose-tote/",
      "details": [
        "100% heavyweight cotton canvas",
        "38 × 40 × 14 cm",
        "Wide gusset for laptops and notebooks",
        "Interior dual slip pockets",
        "Art print by BAZZARO Studio",
        "Spot clean only"
      ]
    }
  },
  {
    "slug": "wildflower-tote",
    "title": "Wildflower Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / Meadow Wildflowers"
    ],
    "description": "A loose meadow of scattered wildflowers printed across cream canvas — casual, sun-drenched and built for everyday carry.",
    "details": [
      "100% cotton canvas",
      "38 × 40 × 14 cm",
      "Heavy-gauge cotton webbing handles",
      "Internal key hook and slip pouch",
      "Eco-friendly water-based inks",
      "Spot clean only"
    ],
    "metadata": {
      "material": "100% cotton canvas",
      "dimensions": "38 × 40 × 14 cm",
      "seo_title": "Wildflower Canvas Tote Bag (₹600) | Meadow Floral Print | BAZZARO",
      "seo_description": "Discover the Wildflower Tote from BAZZARO for ₹600. Cheerful wildflower meadow graphics printed on durable natural cotton canvas with wide shoulder drop. Shop online.",
      "keywords": "wildflower tote bag, meadow floral tote, canvas shopping bag 600, natural cotton tote, summer tote bag",
      "canonical_url": "https://www.bazzaro.com/product/wildflower-tote/",
      "details": [
        "100% cotton canvas",
        "38 × 40 × 14 cm",
        "Heavy-gauge cotton webbing handles",
        "Internal key hook and slip pouch",
        "Eco-friendly water-based inks",
        "Spot clean only"
      ]
    }
  },
  {
    "slug": "rustic-bloom-tote",
    "title": "Rustic Bloom Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / Terracotta Bloom"
    ],
    "description": "Warm earth-toned florals on cream canvas with a hand-finished rustic feel, evoking ceramic studios and slow living.",
    "details": [
      "100% heavyweight cotton canvas",
      "38 × 40 × 14 cm",
      "Reinforced bottom gusset",
      "Internal organizer pockets",
      "Artisan-crafted print finish",
      "Spot clean only"
    ],
    "metadata": {
      "material": "100% heavyweight cotton canvas",
      "dimensions": "38 × 40 × 14 cm",
      "seo_title": "Rustic Bloom Canvas Tote Bag (₹600) | Earth Tone Floral | BAZZARO",
      "seo_description": "Embrace warm earth tones with the Rustic Bloom Canvas Tote at ₹600. Built from heavy cotton canvas with reinforced base. Handcrafted luxury tote from BAZZARO.",
      "keywords": "rustic bloom tote, earth tone floral tote, heavyweight canvas tote 600, aesthetic canvas bag, bazzaro tote",
      "canonical_url": "https://www.bazzaro.com/product/rustic-bloom-tote/",
      "details": [
        "100% heavyweight cotton canvas",
        "38 × 40 × 14 cm",
        "Reinforced bottom gusset",
        "Internal organizer pockets",
        "Artisan-crafted print finish",
        "Spot clean only"
      ]
    }
  },
  {
    "slug": "penguin-parade-tote",
    "title": "Penguin Parade Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / Penguin Monochrome"
    ],
    "description": "A charming illustrated penguin line-up on cream canvas for a delightful, conversation-starting everyday carry.",
    "details": [
      "100% cotton canvas",
      "36 × 38 × 12 cm",
      "Reinforced seam construction",
      "Interior quick-grab phone pocket",
      "High-contrast non-toxic ink print",
      "Spot clean only"
    ],
    "metadata": {
      "material": "100% cotton canvas",
      "dimensions": "36 × 38 × 12 cm",
      "seo_title": "Penguin Parade Tote Bag (₹600) | Illustrated Animal Canvas Tote | BAZZARO",
      "seo_description": "Add charm to your day with the Penguin Parade Tote Bag at ₹600. Screen-printed playful penguins on durable ecru canvas. Lightweight, durable, and spacious. Buy now at BAZZARO.",
      "keywords": "penguin tote bag, animal print tote 600, cute canvas tote, illustrated tote bag, whimsical tote bag",
      "canonical_url": "https://www.bazzaro.com/product/penguin-parade-tote/",
      "details": [
        "100% cotton canvas",
        "36 × 38 × 12 cm",
        "Reinforced seam construction",
        "Interior quick-grab phone pocket",
        "High-contrast non-toxic ink print",
        "Spot clean only"
      ]
    }
  },
  {
    "slug": "anime-art-tote",
    "title": "Anime Art Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / Anime Ink"
    ],
    "description": "A striking illustrated anime scene in sharp monochrome linework across cream canvas — statement art for your daily journey.",
    "details": [
      "100% cotton canvas",
      "36 × 38 × 12 cm",
      "Bar-tack reinforced stress points",
      "Interior slip pocket",
      "High-resolution archival print",
      "Spot clean only"
    ],
    "metadata": {
      "material": "100% cotton canvas",
      "dimensions": "36 × 38 × 12 cm",
      "seo_title": "Anime Art Canvas Tote Bag (₹600) | Japanese Illustration Carry | BAZZARO",
      "seo_description": "Shop the exclusive Anime Art Canvas Tote by BAZZARO Studio for only ₹600. Striking Japanese anime linework on premium cotton canvas. High durability and room for tech essentials.",
      "keywords": "anime tote bag 600, manga canvas tote, japanese anime tote bag, aesthetic anime merchandise, bazzaro anime bag",
      "canonical_url": "https://www.bazzaro.com/product/anime-art-tote/",
      "details": [
        "100% cotton canvas",
        "36 × 38 × 12 cm",
        "Bar-tack reinforced stress points",
        "Interior slip pocket",
        "High-resolution archival print",
        "Spot clean only"
      ]
    }
  },
  {
    "slug": "manga-scene-tote",
    "title": "Manga Scene Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / Manga Monochrome"
    ],
    "description": "A dynamic manga storyboard panel printed in rich graphic detail across durable cream canvas — carrying visual storytelling everywhere.",
    "details": [
      "100% cotton canvas",
      "36 × 38 × 12 cm",
      "Reinforced box handles",
      "Interior phone & sunglasses pocket",
      "Deep black pigment printing",
      "Spot clean only"
    ],
    "metadata": {
      "material": "100% cotton canvas",
      "dimensions": "36 × 38 × 12 cm",
      "seo_title": "Manga Scene Canvas Tote Bag (₹600) | Comic Panel Art Bag | BAZZARO",
      "seo_description": "Carry dynamic visual storytelling with the Manga Scene Tote Bag by BAZZARO for ₹600. Heavy-duty cotton canvas featuring graphic manga art. Free delivery throughout India.",
      "keywords": "manga tote bag, comic book tote bag, monochrome canvas tote 600, graphic tote bag, anime manga accessories",
      "canonical_url": "https://www.bazzaro.com/product/manga-scene-tote/",
      "details": [
        "100% cotton canvas",
        "36 × 38 × 12 cm",
        "Reinforced box handles",
        "Interior phone & sunglasses pocket",
        "Deep black pigment printing",
        "Spot clean only"
      ]
    }
  },
  {
    "slug": "hogwarts-white-tote",
    "title": "White Wizarding Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / White Magic"
    ],
    "description": "Subtle tone-on-tone magical world iconography across cream canvas — designed for fans who prefer understated elegance.",
    "details": [
      "100% cotton canvas",
      "38 × 40 × 14 cm",
      "Comfortable 26 cm strap drop",
      "Interior zip pocket",
      "Subtle monochrome wizarding iconography",
      "Spot clean only"
    ],
    "metadata": {
      "material": "100% cotton canvas",
      "dimensions": "38 × 40 × 14 cm",
      "seo_title": "White Wizarding Tote Bag (₹600) | Subtle Magic Fan Canvas Tote | BAZZARO",
      "seo_description": "Understated and magical: The White Wizarding Tote features subtle mystical linework on natural ecru canvas for ₹600. Spacious, durable, and sophisticated. Order online from BAZZARO.",
      "keywords": "wizarding tote bag 600, magic fan tote, minimalist wizard tote, subtle fandom tote bag, cream canvas tote",
      "canonical_url": "https://www.bazzaro.com/product/hogwarts-white-tote/",
      "details": [
        "100% cotton canvas",
        "38 × 40 × 14 cm",
        "Comfortable 26 cm strap drop",
        "Interior zip pocket",
        "Subtle monochrome wizarding iconography",
        "Spot clean only"
      ]
    }
  },
  {
    "slug": "be-kind-tote",
    "title": "Be Kind Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / Charcoal Script"
    ],
    "description": "A gentle hand-lettered \"Be Kind\" sentiment printed across cream canvas — a positive, feel-good companion for everyday errands.",
    "details": [
      "100% cotton canvas",
      "36 × 38 × 12 cm",
      "Reinforced shoulder straps",
      "Interior drop pocket",
      "Inspirational hand-lettered typography",
      "Spot clean only"
    ],
    "metadata": {
      "material": "100% cotton canvas",
      "dimensions": "36 × 38 × 12 cm",
      "seo_title": "Be Kind Canvas Tote Bag (₹600) | Hand Lettered Slogan Tote | BAZZARO",
      "seo_description": "Spread positivity with the Be Kind Canvas Tote Bag for only ₹600. Pure natural cotton, sturdy double stitching, and timeless script. Order your positive carry at BAZZARO.",
      "keywords": "be kind tote bag 600, inspirational tote bag, positive slogan tote, cotton canvas grocery bag, bazzaro be kind",
      "canonical_url": "https://www.bazzaro.com/product/be-kind-tote/",
      "details": [
        "100% cotton canvas",
        "36 × 38 × 12 cm",
        "Reinforced shoulder straps",
        "Interior drop pocket",
        "Inspirational hand-lettered typography",
        "Spot clean only"
      ]
    }
  },
  {
    "slug": "hogwarts-blue-tote",
    "title": "Blue Wizarding Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / Royal Blue Magic"
    ],
    "description": "Rich royal blue wizarding-world iconography and celestial motifs across cream canvas — a collector piece for fantasy enthusiasts.",
    "details": [
      "100% cotton canvas",
      "38 × 40 × 14 cm",
      "Heavy-duty handles with box stitching",
      "Interior slip pocket",
      "Vibrant deep blue all-over print",
      "Spot clean only"
    ],
    "metadata": {
      "material": "100% cotton canvas",
      "dimensions": "38 × 40 × 14 cm",
      "seo_title": "Blue Wizarding Canvas Tote Bag (₹600) | Celestial Magic Tote | BAZZARO",
      "seo_description": "The Blue Wizarding Tote by BAZZARO Studio features rich blue celestial and magic crest artwork on natural cotton canvas for ₹600. High capacity, durable, and stylish.",
      "keywords": "blue wizarding tote bag 600, harry potter aesthetic tote, celestial magic tote, blue printed canvas bag, bazzaro studio",
      "canonical_url": "https://www.bazzaro.com/product/hogwarts-blue-tote/",
      "details": [
        "100% cotton canvas",
        "38 × 40 × 14 cm",
        "Heavy-duty handles with box stitching",
        "Interior slip pocket",
        "Vibrant deep blue all-over print",
        "Spot clean only"
      ]
    }
  },
  {
    "slug": "chemistry-nerd-tote",
    "title": "Chemistry Nerd Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / Molecular Blueprint"
    ],
    "description": "Lab-bench molecular structures and chemistry schematics on cream canvas — witty, smart, and designed for STEM minds.",
    "details": [
      "100% cotton canvas",
      "36 × 38 × 12 cm",
      "Reinforced shoulder drop straps",
      "Internal organizer slot for pens & notebook",
      "Crisp molecular chemistry graphic print",
      "Spot clean only"
    ],
    "metadata": {
      "material": "100% cotton canvas",
      "dimensions": "36 × 38 × 12 cm",
      "seo_title": "Chemistry Nerd Tote Bag (₹600) | Science Molecule Canvas Tote | BAZZARO",
      "seo_description": "Celebrate science in style with the Chemistry Nerd Canvas Tote Bag at ₹600. Accurate molecular formulas and scientific diagrams on sturdy cotton canvas. Buy at BAZZARO.",
      "keywords": "chemistry tote bag 600, science nerd tote, molecule canvas tote, stem gift bag, bazzaro science tote",
      "canonical_url": "https://www.bazzaro.com/product/chemistry-nerd-tote/",
      "details": [
        "100% cotton canvas",
        "36 × 38 × 12 cm",
        "Reinforced shoulder drop straps",
        "Internal organizer slot for pens & notebook",
        "Crisp molecular chemistry graphic print",
        "Spot clean only"
      ]
    }
  },
  {
    "slug": "garden-bloom-tote",
    "title": "Garden Bloom Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / Garden Botanical"
    ],
    "description": "A vibrant English cottage garden in full bloom across cream canvas — like carrying a fresh-cut bouquet wherever you wander.",
    "details": [
      "100% cotton canvas",
      "38 × 40 × 14 cm",
      "Generous 14 cm base gusset",
      "Interior drop pouch for valuables",
      "Multi-color delicate botanical linework",
      "Spot clean only"
    ],
    "metadata": {
      "material": "100% cotton canvas",
      "dimensions": "38 × 40 × 14 cm",
      "seo_title": "Garden Bloom Canvas Tote Bag (₹600) | Cottagecore Floral Tote | BAZZARO",
      "seo_description": "Carry floral elegance with the Garden Bloom Canvas Tote for ₹600. Lush cottage garden botanical illustrations printed on durable heavyweight canvas. Shop online at BAZZARO.",
      "keywords": "garden bloom tote, cottagecore tote bag, floral canvas tote bag 600, botanical shopping bag, bazzaro floral carry",
      "canonical_url": "https://www.bazzaro.com/product/garden-bloom-tote/",
      "details": [
        "100% cotton canvas",
        "38 × 40 × 14 cm",
        "Generous 14 cm base gusset",
        "Interior drop pouch for valuables",
        "Multi-color delicate botanical linework",
        "Spot clean only"
      ]
    }
  },
  {
    "slug": "stay-safe-tote",
    "title": "Stay Safe Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / Protective Monochrome"
    ],
    "description": "A minimalist protective sigil and thoughtful \"Stay Safe\" motif on cream canvas — quiet reassurance for every daily commute.",
    "details": [
      "100% cotton canvas",
      "36 × 38 × 12 cm",
      "Reinforced top hem with double stitching",
      "Interior slip pocket",
      "Minimalist geometric typography",
      "Spot clean only"
    ],
    "metadata": {
      "material": "100% cotton canvas",
      "dimensions": "36 × 38 × 12 cm",
      "seo_title": "Stay Safe Canvas Tote Bag (₹600) | Minimalist Typography Tote | BAZZARO",
      "seo_description": "The Stay Safe Canvas Tote Bag features understated geometric typography and clean modern lines on natural ecru canvas for ₹600. Lightweight and strong for daily wear.",
      "keywords": "stay safe tote bag 600, minimalist canvas tote, typography tote bag, aesthetic cotton bag, bazzaro canvas",
      "canonical_url": "https://www.bazzaro.com/product/stay-safe-tote/",
      "details": [
        "100% cotton canvas",
        "36 × 38 × 12 cm",
        "Reinforced top hem with double stitching",
        "Interior slip pocket",
        "Minimalist geometric typography",
        "Spot clean only"
      ]
    }
  },
  {
    "slug": "classic-canvas-mockup-tote",
    "title": "Classic Canvas Print Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / Studio Edition"
    ],
    "description": "The definitive studio canvas tote with an artistic print treatment — a clean, dependable daily bag celebrating classic craftsmanship.",
    "details": [
      "100% cotton canvas",
      "38 × 40 × 14 cm",
      "Double-thick cotton webbing handles",
      "Interior zip pocket",
      "Studio edition print detail",
      "Spot clean only"
    ],
    "metadata": {
      "material": "100% cotton canvas",
      "dimensions": "38 × 40 × 14 cm",
      "seo_title": "Classic Canvas Print Tote Bag (₹600) | Studio Edition Everyday Carry | BAZZARO",
      "seo_description": "Shop the Classic Canvas Print Tote by BAZZARO Studio for ₹600. 38x40cm everyday carry silhouette in heavyweight cotton duck canvas. Built for longevity and effortless style.",
      "keywords": "classic canvas print tote, everyday canvas tote 600, studio edition tote bag, heavy cotton tote, bazzaro bags",
      "canonical_url": "https://www.bazzaro.com/product/classic-canvas-mockup-tote/",
      "details": [
        "100% cotton canvas",
        "38 × 40 × 14 cm",
        "Double-thick cotton webbing handles",
        "Interior zip pocket",
        "Studio edition print detail",
        "Spot clean only"
      ]
    }
  },
  {
    "slug": "artists-canvas-mockup-tote",
    "title": "Artist's Canvas Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / Sketchbook Marks"
    ],
    "description": "An artist's sketchbook aesthetic on cream canvas — gallery-casual painterly marks designed for creative, intentional everyday carry.",
    "details": [
      "100% cotton canvas",
      "38 × 40 × 14 cm",
      "Reinforced bottom gusset",
      "Interior brush & pencil pocket",
      "Painterly atelier texture print",
      "Spot clean only"
    ],
    "metadata": {
      "material": "100% cotton canvas",
      "dimensions": "38 × 40 × 14 cm",
      "seo_title": "Artist's Canvas Tote Bag (₹600) | Painterly Sketchbook Tote | BAZZARO",
      "seo_description": "Designed for creators and art enthusiasts: The Artist's Canvas Tote Bag features expressive painterly motifs on natural cotton canvas for ₹600. Practical interior pockets.",
      "keywords": "artists canvas tote bag, painterly tote bag 600, sketchbook tote, creative canvas tote, bazzaro studio",
      "canonical_url": "https://www.bazzaro.com/product/artists-canvas-mockup-tote/",
      "details": [
        "100% cotton canvas",
        "38 × 40 × 14 cm",
        "Reinforced bottom gusset",
        "Interior brush & pencil pocket",
        "Painterly atelier texture print",
        "Spot clean only"
      ]
    }
  },
  {
    "slug": "we-are-all-won-tote",
    "title": "We Are All One Tote",
    "material": "canvas",
    "size": "Everyday",
    "brand": "bazzaro-studio",
    "price": 600,
    "compareAt": 1200,
    "colors": [
      "Ecru / Unity Script"
    ],
    "description": "A calligraphic \"We Are All One\" statement over cream canvas — celebrating unity and shared human connection in an effortless silhouette.",
    "details": [
      "100% cotton canvas",
      "36 × 38 × 12 cm",
      "Comfortable wide cotton handles",
      "Interior drop pocket",
      "Handwritten typography screen print",
      "Spot clean only"
    ],
    "metadata": {
      "material": "100% cotton canvas",
      "dimensions": "36 × 38 × 12 cm",
      "seo_title": "We Are All One Canvas Tote Bag (₹600) | Unity Slogan Tote | BAZZARO",
      "seo_description": "Carry a message of unity with the We Are All One Tote for ₹600. Made with premium natural cotton canvas, spacious storage, and mindful hand-lettered print. Free shipping in India.",
      "keywords": "we are all one tote 600, unity slogan tote bag, mindful canvas tote, inspirational tote bag, bazzaro unity bag",
      "canonical_url": "https://www.bazzaro.com/product/we-are-all-won-tote/",
      "details": [
        "100% cotton canvas",
        "36 × 38 × 12 cm",
        "Comfortable wide cotton handles",
        "Interior drop pocket",
        "Handwritten typography screen print",
        "Spot clean only"
      ]
    }
  }
];

const COLLECTIONS = [
  {
    slug: "new-in",
    name: "New In",
    description: "The latest BAZZARO Studio art totes.",
    productSlugs: ["botanical-blush-tote","rosa-floral-tote","vintage-rose-tote","wildflower-tote","rustic-bloom-tote","penguin-parade-tote","anime-art-tote","manga-scene-tote","hogwarts-white-tote","be-kind-tote","hogwarts-blue-tote","chemistry-nerd-tote","garden-bloom-tote","stay-safe-tote","classic-canvas-mockup-tote","artists-canvas-mockup-tote","we-are-all-won-tote"]
  },
  {
    slug: "best-sellers",
    name: "Best Sellers",
    description: "Our most popular illustrated canvas totes.",
    productSlugs: ["botanical-blush-tote","penguin-parade-tote","anime-art-tote","manga-scene-tote","vintage-rose-tote"]
  },
  {
    slug: "everyday-essentials",
    name: "Everyday Essentials",
    description: "Heavyweight canvas totes sized for daily life.",
    productSlugs: ["botanical-blush-tote","rosa-floral-tote","vintage-rose-tote","wildflower-tote","rustic-bloom-tote","penguin-parade-tote","anime-art-tote","manga-scene-tote","hogwarts-white-tote","be-kind-tote","hogwarts-blue-tote","chemistry-nerd-tote","garden-bloom-tote","stay-safe-tote","classic-canvas-mockup-tote","artists-canvas-mockup-tote","we-are-all-won-tote"]
  }
];

// ---------------------------------------------------------------------------

export default async function seedBazzaro({ container }: { container: MedusaContainer }) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);

  // Clean up old catalog
  logger.info("Removing demo catalog...");
  const { data: demoProducts } = await query.graph({ entity: "product", fields: ["id"] });
  if (demoProducts.length) {
    await deleteProductsWorkflow(container).run({ input: { ids: demoProducts.map((p) => p.id) } });
  }
  const { data: demoCategories } = await query.graph({
    entity: "product_category",
    fields: ["id", "parent_category_id"],
  });
  const demoChildCategories = demoCategories.filter((c) => c.parent_category_id);
  const demoParentCategories = demoCategories.filter((c) => !c.parent_category_id);
  if (demoChildCategories.length) {
    await deleteProductCategoriesWorkflow(container).run({ input: demoChildCategories.map((c) => c.id) });
  }
  if (demoParentCategories.length) {
    await deleteProductCategoriesWorkflow(container).run({ input: demoParentCategories.map((c) => c.id) });
  }
  const { data: demoCollections } = await query.graph({ entity: "product_collection", fields: ["id"] });
  if (demoCollections.length) {
    await deleteCollectionsWorkflow(container).run({ input: { ids: demoCollections.map((c) => c.id) } });
  }
  const { data: demoTypes } = await query.graph({ entity: "product_type", fields: ["id"] });
  if (demoTypes.length) {
    await deleteProductTypesWorkflow(container).run({ input: { ids: demoTypes.map((t) => t.id) } });
  }

  // Reuse default sales channel and shipping profile
  const { data: salesChannels } = await query.graph({ entity: "sales_channel", fields: ["id"] });
  const defaultSalesChannel = salesChannels[0];
  const { data: shippingProfiles } = await query.graph({ entity: "shipping_profile", fields: ["id"] });
  const shippingProfile = shippingProfiles[0];

  // INR region
  logger.info("Seeding INR region...");
  const { data: existingRegions } = await query.graph({ entity: "region", fields: ["id", "currency_code"] });
  let usRegionId = existingRegions.find((r) => r.currency_code === "inr")?.id;
  if (!usRegionId) {
    const { result } = await createRegionsWorkflow(container).run({
      input: { regions: [{ name: "India", currency_code: "inr", countries: ["in"], payment_providers: ["pp_system_default"] }] },
    });
    usRegionId = result[0]?.id;
  }

  // Brands (as product types)
  logger.info("Seeding brands...");
  const { result: typeResult } = await createProductTypesWorkflow(container).run({
    input: { product_types: BRANDS.map((b) => ({ value: b.name })) },
  });
  const typeIdByBrand = Object.fromEntries(BRANDS.map((b, i) => [b.slug, typeResult[i].id]));

  // Categories
  logger.info("Seeding categories...");
  const { result: parentCats } = await createProductCategoriesWorkflow(container).run({
    input: { product_categories: MATERIALS.map((m) => ({ name: m.name, handle: m.slug, is_active: true })) },
  });
  const parentIdByMaterial = Object.fromEntries(MATERIALS.map((m, i) => [m.slug, parentCats[i].id]));

  const childInputs = MATERIALS.flatMap((m) =>
    SIZES.map((size) => ({
      name: size,
      handle: `${m.slug}-${sizeSlug(size)}`,
      is_active: true,
      parent_category_id: parentIdByMaterial[m.slug],
    }))
  );
  const { result: childCats } = await createProductCategoriesWorkflow(container).run({
    input: { product_categories: childInputs },
  });
  const childIdByKey = Object.fromEntries(
    MATERIALS.flatMap((m) => SIZES.map((size) => [`${m.slug}:${size}`, childCats.find((c) => c.handle === `${m.slug}-${sizeSlug(size)}`)!.id]))
  );

  // Products
  logger.info(`Seeding ${PRODUCTS.length} products at ₹600 each...`);
  const { result: createdProducts } = await createProductsWorkflow(container).run({
    input: {
      products: PRODUCTS.map((p) => ({
        title: p.title,
        handle: p.slug,
        description: p.description,
        status: ProductStatus.PUBLISHED,
        category_ids: [childIdByKey[`${p.material}:${p.size}`]],
        type_id: typeIdByBrand[p.brand],
        shipping_profile_id: shippingProfile.id,
        metadata: {
          ...p.metadata,
          details: p.details,
          ...(p.compareAt ? { compareAtPrice: String(p.compareAt * 100) } : {})
        },
        options: [{ title: "Color", values: p.colors }],
        variants: p.colors.map((color) => ({
          title: color,
          sku: `${p.slug}-${color}`.toUpperCase().replace(/\s+/g, "-"),
          options: { Color: color },
          prices: [
            { amount: p.price * 100, currency_code: "inr" },
          ],
        })),
        sales_channels: [{ id: defaultSalesChannel.id }],
      })),
    },
  });
  const productIdByHandle = Object.fromEntries(createdProducts.map((p) => [p.handle, p.id]));

  // Collections
  logger.info("Seeding collections...");
  const { result: collectionResult } = await createCollectionsWorkflow(container).run({
    input: { collections: COLLECTIONS.map((c) => ({ title: c.name, handle: c.slug, metadata: { description: c.description } })) },
  });

  const productModuleService = container.resolve(Modules.PRODUCT);
  for (const c of COLLECTIONS) {
    const collection = collectionResult.find((r) => r.handle === c.slug)!;
    const productIds = c.productSlugs.map((slug) => productIdByHandle[slug]).filter(Boolean);
    if (productIds.length > 0) {
      await productModuleService.updateProducts({ id: productIds }, { collection_id: collection.id });
    }
  }

  // Inventory
  logger.info("Seeding inventory levels...");
  const { data: stockLocations } = await query.graph({ entity: "stock_location", fields: ["id"] });
  const stockLocation = stockLocations[0];
  const { data: inventoryItems } = await query.graph({ entity: "inventory_item", fields: ["id"] });
  await createInventoryLevelsWorkflow(container).run({
    input: {
      inventory_levels: inventoryItems.map((item) => ({
        location_id: stockLocation.id,
        stocked_quantity: 1000,
        inventory_item_id: item.id,
      })),
    },
  });

  logger.info(`Bazzaro seed complete: ${PRODUCTS.length} products @ ₹600. All demo data removed.`);
}
