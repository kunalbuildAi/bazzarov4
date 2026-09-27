import { Product } from "@/lib/types";
import { medusaEnabled, fetchMedusaProducts } from "@/lib/medusa";

const oneSize = ["One Size"];

export const products: Product[] = [
  {
    "slug": "botanical-blush-tote",
    "name": "Botanical Canvas Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "botanical-floral",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "A soft blush floral print over heavyweight cream cotton canvas — an effortless everyday tote with an editorial art-studio feel.",
    "details": [
      "100% heavyweight cotton canvas",
      "38 × 40 × 14 cm",
      "Reinforced box-stitched handles (28 cm drop)",
      "Interior zip compartment and slip pocket",
      "Exclusive screen-printed botanical illustration",
      "Spot clean with mild soap"
    ],
    "material": "100% heavyweight cotton canvas",
    "dimensions": "38 × 40 × 14 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / Blush Floral"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 85,
    "rating": 4.9,
    "reviewCount": 28,
    "bestFor": [
      "Daily Errands",
      "Art Galleries",
      "Farmers Market"
    ],
    "seoTitle": "Botanical Canvas Tote Bag (₹600) | Handprinted Studio Tote | BAZZARO",
    "seoDescription": "Shop the Botanical Canvas Tote Bag by BAZZARO Studio for only ₹600. Made with 100% heavyweight cream cotton canvas with botanical blush artwork. Free shipping in India.",
    "keywords": [
      "botanical canvas tote",
      "floral tote bag",
      "cotton canvas tote bag",
      "cream tote bag",
      "designer canvas tote 600 india"
    ]
  },
  {
    "slug": "rosa-floral-tote",
    "name": "Rosa Floral Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "botanical-floral",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "Roses in muted vintage tones bloom across this roomy cream canvas tote, crafted for effortless daily carry and romantic charm.",
    "details": [
      "100% heavyweight cotton canvas",
      "38 × 40 × 14 cm",
      "Reinforced shoulder webbing straps",
      "Interior slip pocket for quick access",
      "Archival fade-resistant pigment print",
      "Spot clean only"
    ],
    "material": "100% heavyweight cotton canvas",
    "dimensions": "38 × 40 × 14 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / Rosa Vintage"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 64,
    "rating": 4.8,
    "reviewCount": 22,
    "bestFor": [
      "Weekend Outings",
      "Floral Lovers",
      "Book Lovers"
    ],
    "seoTitle": "Rosa Floral Canvas Tote Bag (₹600) | Vintage Botanical Tote | BAZZARO",
    "seoDescription": "The Rosa Floral Tote features heritage rose botanical illustration on premium ecru cotton canvas for ₹600. Generous 38x40cm volume. Order online at BAZZARO.",
    "keywords": [
      "rosa floral tote",
      "vintage rose tote bag",
      "botanical tote bag",
      "cotton canvas handbag 600",
      "bazzaro studio tote"
    ]
  },
  {
    "slug": "vintage-rose-tote",
    "name": "Vintage Rose Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "botanical-floral",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "A heritage rose print on heavyweight canvas gives this tote timeless, gallery-wall elegance with generous depth.",
    "details": [
      "100% heavyweight cotton canvas",
      "38 × 40 × 14 cm",
      "Wide gusset for laptops and notebooks",
      "Interior dual slip pockets",
      "Art print by BAZZARO Studio",
      "Spot clean only"
    ],
    "material": "100% heavyweight cotton canvas",
    "dimensions": "38 × 40 × 14 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / Heritage Rose"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 50,
    "rating": 5,
    "reviewCount": 31,
    "bestFor": [
      "Museum Days",
      "Coffee Shops",
      "Creative Work"
    ],
    "seoTitle": "Vintage Rose Canvas Tote Bag (₹600) | Heritage Floral Bag | BAZZARO",
    "seoDescription": "Shop the Vintage Rose Canvas Tote by BAZZARO Studio for ₹600. Archival rose print on heavy cotton duck with spacious interior. Handcrafted finish with pan-India delivery.",
    "keywords": [
      "vintage rose tote bag",
      "heritage canvas tote",
      "printed tote bag india 600",
      "aesthetic tote bag",
      "bazzaro canvas tote"
    ]
  },
  {
    "slug": "wildflower-tote",
    "name": "Wildflower Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "botanical-floral",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "A loose meadow of scattered wildflowers printed across cream canvas — casual, sun-drenched and built for everyday carry.",
    "details": [
      "100% cotton canvas",
      "38 × 40 × 14 cm",
      "Heavy-gauge cotton webbing handles",
      "Internal key hook and slip pouch",
      "Eco-friendly water-based inks",
      "Spot clean only"
    ],
    "material": "100% cotton canvas",
    "dimensions": "38 × 40 × 14 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / Meadow Wildflowers"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 72,
    "rating": 4.8,
    "reviewCount": 19,
    "bestFor": [
      "Park Picnics",
      "Casual Brunch",
      "Everyday Commute"
    ],
    "seoTitle": "Wildflower Canvas Tote Bag (₹600) | Meadow Floral Print | BAZZARO",
    "seoDescription": "Discover the Wildflower Tote from BAZZARO for ₹600. Cheerful wildflower meadow graphics printed on durable natural cotton canvas with wide shoulder drop. Shop online.",
    "keywords": [
      "wildflower tote bag",
      "meadow floral tote",
      "canvas shopping bag 600",
      "natural cotton tote",
      "summer tote bag"
    ]
  },
  {
    "slug": "rustic-bloom-tote",
    "name": "Rustic Bloom Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "botanical-floral",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "Warm earth-toned florals on cream canvas with a hand-finished rustic feel, evoking ceramic studios and slow living.",
    "details": [
      "100% heavyweight cotton canvas",
      "38 × 40 × 14 cm",
      "Reinforced bottom gusset",
      "Internal organizer pockets",
      "Artisan-crafted print finish",
      "Spot clean only"
    ],
    "material": "100% heavyweight cotton canvas",
    "dimensions": "38 × 40 × 14 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / Terracotta Bloom"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 45,
    "rating": 4.9,
    "reviewCount": 16,
    "bestFor": [
      "Art Supplies",
      "Weekend Getaway",
      "Daily Essentials"
    ],
    "seoTitle": "Rustic Bloom Canvas Tote Bag (₹600) | Earth Tone Floral | BAZZARO",
    "seoDescription": "Embrace warm earth tones with the Rustic Bloom Canvas Tote at ₹600. Built from heavy cotton canvas with reinforced base. Handcrafted luxury tote from BAZZARO.",
    "keywords": [
      "rustic bloom tote",
      "earth tone floral tote",
      "heavyweight canvas tote 600",
      "aesthetic canvas bag",
      "bazzaro tote"
    ]
  },
  {
    "slug": "penguin-parade-tote",
    "name": "Penguin Parade Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "graphic-prints",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "A charming illustrated penguin line-up on cream canvas for a delightful, conversation-starting everyday carry.",
    "details": [
      "100% cotton canvas",
      "36 × 38 × 12 cm",
      "Reinforced seam construction",
      "Interior quick-grab phone pocket",
      "High-contrast non-toxic ink print",
      "Spot clean only"
    ],
    "material": "100% cotton canvas",
    "dimensions": "36 × 38 × 12 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / Penguin Monochrome"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 90,
    "rating": 4.9,
    "reviewCount": 42,
    "bestFor": [
      "Casual Outings",
      "Animal Lovers",
      "Gift Giving"
    ],
    "seoTitle": "Penguin Parade Tote Bag (₹600) | Illustrated Animal Canvas Tote | BAZZARO",
    "seoDescription": "Add charm to your day with the Penguin Parade Tote Bag at ₹600. Screen-printed playful penguins on durable ecru canvas. Lightweight, durable, and spacious. Buy now at BAZZARO.",
    "keywords": [
      "penguin tote bag",
      "animal print tote 600",
      "cute canvas tote",
      "illustrated tote bag",
      "whimsical tote bag"
    ]
  },
  {
    "slug": "anime-art-tote",
    "name": "Anime Art Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "anime-manga",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "A striking illustrated anime scene in sharp monochrome linework across cream canvas — statement art for your daily journey.",
    "details": [
      "100% cotton canvas",
      "36 × 38 × 12 cm",
      "Bar-tack reinforced stress points",
      "Interior slip pocket",
      "High-resolution archival print",
      "Spot clean only"
    ],
    "material": "100% cotton canvas",
    "dimensions": "36 × 38 × 12 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / Anime Ink"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 110,
    "rating": 5,
    "reviewCount": 54,
    "bestFor": [
      "Anime Fans",
      "College Campus",
      "Creative Studios"
    ],
    "seoTitle": "Anime Art Canvas Tote Bag (₹600) | Japanese Illustration Carry | BAZZARO",
    "seoDescription": "Shop the exclusive Anime Art Canvas Tote by BAZZARO Studio for only ₹600. Striking Japanese anime linework on premium cotton canvas. High durability and room for tech essentials.",
    "keywords": [
      "anime tote bag 600",
      "manga canvas tote",
      "japanese anime tote bag",
      "aesthetic anime merchandise",
      "bazzaro anime bag"
    ]
  },
  {
    "slug": "manga-scene-tote",
    "name": "Manga Scene Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "anime-manga",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "A dynamic manga storyboard panel printed in rich graphic detail across durable cream canvas — carrying visual storytelling everywhere.",
    "details": [
      "100% cotton canvas",
      "36 × 38 × 12 cm",
      "Reinforced box handles",
      "Interior phone & sunglasses pocket",
      "Deep black pigment printing",
      "Spot clean only"
    ],
    "material": "100% cotton canvas",
    "dimensions": "36 × 38 × 12 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / Manga Monochrome"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 95,
    "rating": 4.9,
    "reviewCount": 38,
    "bestFor": [
      "Graphic Novel Fans",
      "Campus Life",
      "Everyday Carry"
    ],
    "seoTitle": "Manga Scene Canvas Tote Bag (₹600) | Comic Panel Art Bag | BAZZARO",
    "seoDescription": "Carry dynamic visual storytelling with the Manga Scene Tote Bag by BAZZARO for ₹600. Heavy-duty cotton canvas featuring graphic manga art. Free delivery throughout India.",
    "keywords": [
      "manga tote bag",
      "comic book tote bag",
      "monochrome canvas tote 600",
      "graphic tote bag",
      "anime manga accessories"
    ]
  },
  {
    "slug": "hogwarts-white-tote",
    "name": "White Wizarding Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "anime-manga",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "Subtle tone-on-tone magical world iconography across cream canvas — designed for fans who prefer understated elegance.",
    "details": [
      "100% cotton canvas",
      "38 × 40 × 14 cm",
      "Comfortable 26 cm strap drop",
      "Interior zip pocket",
      "Subtle monochrome wizarding iconography",
      "Spot clean only"
    ],
    "material": "100% cotton canvas",
    "dimensions": "38 × 40 × 14 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / White Magic"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 80,
    "rating": 4.8,
    "reviewCount": 30,
    "bestFor": [
      "Bookstore Visits",
      "Library Runs",
      "Understated Magic"
    ],
    "seoTitle": "White Wizarding Tote Bag (₹600) | Subtle Magic Fan Canvas Tote | BAZZARO",
    "seoDescription": "Understated and magical: The White Wizarding Tote features subtle mystical linework on natural ecru canvas for ₹600. Spacious, durable, and sophisticated. Order online from BAZZARO.",
    "keywords": [
      "wizarding tote bag 600",
      "magic fan tote",
      "minimalist wizard tote",
      "subtle fandom tote bag",
      "cream canvas tote"
    ]
  },
  {
    "slug": "be-kind-tote",
    "name": "Be Kind Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "graphic-prints",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "A gentle hand-lettered \"Be Kind\" sentiment printed across cream canvas — a positive, feel-good companion for everyday errands.",
    "details": [
      "100% cotton canvas",
      "36 × 38 × 12 cm",
      "Reinforced shoulder straps",
      "Interior drop pocket",
      "Inspirational hand-lettered typography",
      "Spot clean only"
    ],
    "material": "100% cotton canvas",
    "dimensions": "36 × 38 × 12 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / Charcoal Script"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 120,
    "rating": 4.9,
    "reviewCount": 47,
    "bestFor": [
      "Daily Commute",
      "Weekend Market",
      "Thoughtful Gifting"
    ],
    "seoTitle": "Be Kind Canvas Tote Bag (₹600) | Hand Lettered Slogan Tote | BAZZARO",
    "seoDescription": "Spread positivity with the Be Kind Canvas Tote Bag for only ₹600. Pure natural cotton, sturdy double stitching, and timeless script. Order your positive carry at BAZZARO.",
    "keywords": [
      "be kind tote bag 600",
      "inspirational tote bag",
      "positive slogan tote",
      "cotton canvas grocery bag",
      "bazzaro be kind"
    ]
  },
  {
    "slug": "hogwarts-blue-tote",
    "name": "Blue Wizarding Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "anime-manga",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "Rich royal blue wizarding-world iconography and celestial motifs across cream canvas — a collector piece for fantasy enthusiasts.",
    "details": [
      "100% cotton canvas",
      "38 × 40 × 14 cm",
      "Heavy-duty handles with box stitching",
      "Interior slip pocket",
      "Vibrant deep blue all-over print",
      "Spot clean only"
    ],
    "material": "100% cotton canvas",
    "dimensions": "38 × 40 × 14 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / Royal Blue Magic"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 75,
    "rating": 5,
    "reviewCount": 35,
    "bestFor": [
      "Fantasy Lovers",
      "Book Club",
      "Daily Carry"
    ],
    "seoTitle": "Blue Wizarding Canvas Tote Bag (₹600) | Celestial Magic Tote | BAZZARO",
    "seoDescription": "The Blue Wizarding Tote by BAZZARO Studio features rich blue celestial and magic crest artwork on natural cotton canvas for ₹600. High capacity, durable, and stylish.",
    "keywords": [
      "blue wizarding tote bag 600",
      "harry potter aesthetic tote",
      "celestial magic tote",
      "blue printed canvas bag",
      "bazzaro studio"
    ]
  },
  {
    "slug": "chemistry-nerd-tote",
    "name": "Chemistry Nerd Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "graphic-prints",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "Lab-bench molecular structures and chemistry schematics on cream canvas — witty, smart, and designed for STEM minds.",
    "details": [
      "100% cotton canvas",
      "36 × 38 × 12 cm",
      "Reinforced shoulder drop straps",
      "Internal organizer slot for pens & notebook",
      "Crisp molecular chemistry graphic print",
      "Spot clean only"
    ],
    "material": "100% cotton canvas",
    "dimensions": "36 × 38 × 12 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / Molecular Blueprint"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 68,
    "rating": 4.9,
    "reviewCount": 29,
    "bestFor": [
      "STEM Students",
      "Science Teachers",
      "Campus Commute"
    ],
    "seoTitle": "Chemistry Nerd Tote Bag (₹600) | Science Molecule Canvas Tote | BAZZARO",
    "seoDescription": "Celebrate science in style with the Chemistry Nerd Canvas Tote Bag at ₹600. Accurate molecular formulas and scientific diagrams on sturdy cotton canvas. Buy at BAZZARO.",
    "keywords": [
      "chemistry tote bag 600",
      "science nerd tote",
      "molecule canvas tote",
      "stem gift bag",
      "bazzaro science tote"
    ]
  },
  {
    "slug": "garden-bloom-tote",
    "name": "Garden Bloom Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "botanical-floral",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "A vibrant English cottage garden in full bloom across cream canvas — like carrying a fresh-cut bouquet wherever you wander.",
    "details": [
      "100% cotton canvas",
      "38 × 40 × 14 cm",
      "Generous 14 cm base gusset",
      "Interior drop pouch for valuables",
      "Multi-color delicate botanical linework",
      "Spot clean only"
    ],
    "material": "100% cotton canvas",
    "dimensions": "38 × 40 × 14 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / Garden Botanical"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 82,
    "rating": 4.8,
    "reviewCount": 25,
    "bestFor": [
      "Flower Markets",
      "Weekend Walks",
      "Gift for Her"
    ],
    "seoTitle": "Garden Bloom Canvas Tote Bag (₹600) | Cottagecore Floral Tote | BAZZARO",
    "seoDescription": "Carry floral elegance with the Garden Bloom Canvas Tote for ₹600. Lush cottage garden botanical illustrations printed on durable heavyweight canvas. Shop online at BAZZARO.",
    "keywords": [
      "garden bloom tote",
      "cottagecore tote bag",
      "floral canvas tote bag 600",
      "botanical shopping bag",
      "bazzaro floral carry"
    ]
  },
  {
    "slug": "stay-safe-tote",
    "name": "Stay Safe Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "graphic-prints",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "A minimalist protective sigil and thoughtful \"Stay Safe\" motif on cream canvas — quiet reassurance for every daily commute.",
    "details": [
      "100% cotton canvas",
      "36 × 38 × 12 cm",
      "Reinforced top hem with double stitching",
      "Interior slip pocket",
      "Minimalist geometric typography",
      "Spot clean only"
    ],
    "material": "100% cotton canvas",
    "dimensions": "36 × 38 × 12 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / Protective Monochrome"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 60,
    "rating": 4.7,
    "reviewCount": 18,
    "bestFor": [
      "Urban Commute",
      "Travel Bag",
      "Everyday Errands"
    ],
    "seoTitle": "Stay Safe Canvas Tote Bag (₹600) | Minimalist Typography Tote | BAZZARO",
    "seoDescription": "The Stay Safe Canvas Tote Bag features understated geometric typography and clean modern lines on natural ecru canvas for ₹600. Lightweight and strong for daily wear.",
    "keywords": [
      "stay safe tote bag 600",
      "minimalist canvas tote",
      "typography tote bag",
      "aesthetic cotton bag",
      "bazzaro canvas"
    ]
  },
  {
    "slug": "classic-canvas-mockup-tote",
    "name": "Classic Canvas Print Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "graphic-prints",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "The definitive studio canvas tote with an artistic print treatment — a clean, dependable daily bag celebrating classic craftsmanship.",
    "details": [
      "100% cotton canvas",
      "38 × 40 × 14 cm",
      "Double-thick cotton webbing handles",
      "Interior zip pocket",
      "Studio edition print detail",
      "Spot clean only"
    ],
    "material": "100% cotton canvas",
    "dimensions": "38 × 40 × 14 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / Studio Edition"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 95,
    "rating": 4.8,
    "reviewCount": 33,
    "bestFor": [
      "Work & Study",
      "Shopping",
      "Everyday Use"
    ],
    "seoTitle": "Classic Canvas Print Tote Bag (₹600) | Studio Edition Everyday Carry | BAZZARO",
    "seoDescription": "Shop the Classic Canvas Print Tote by BAZZARO Studio for ₹600. 38x40cm everyday carry silhouette in heavyweight cotton duck canvas. Built for longevity and effortless style.",
    "keywords": [
      "classic canvas print tote",
      "everyday canvas tote 600",
      "studio edition tote bag",
      "heavy cotton tote",
      "bazzaro bags"
    ]
  },
  {
    "slug": "artists-canvas-mockup-tote",
    "name": "Artist's Canvas Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "graphic-prints",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "An artist's sketchbook aesthetic on cream canvas — gallery-casual painterly marks designed for creative, intentional everyday carry.",
    "details": [
      "100% cotton canvas",
      "38 × 40 × 14 cm",
      "Reinforced bottom gusset",
      "Interior brush & pencil pocket",
      "Painterly atelier texture print",
      "Spot clean only"
    ],
    "material": "100% cotton canvas",
    "dimensions": "38 × 40 × 14 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / Sketchbook Marks"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 55,
    "rating": 4.9,
    "reviewCount": 21,
    "bestFor": [
      "Sketching Trips",
      "Creative Offices",
      "Studio Days"
    ],
    "seoTitle": "Artist's Canvas Tote Bag (₹600) | Painterly Sketchbook Tote | BAZZARO",
    "seoDescription": "Designed for creators and art enthusiasts: The Artist's Canvas Tote Bag features expressive painterly motifs on natural cotton canvas for ₹600. Practical interior pockets.",
    "keywords": [
      "artists canvas tote bag",
      "painterly tote bag 600",
      "sketchbook tote",
      "creative canvas tote",
      "bazzaro studio"
    ]
  },
  {
    "slug": "we-are-all-won-tote",
    "name": "We Are All One Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "graphic-prints",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "A calligraphic \"We Are All One\" statement over cream canvas — celebrating unity and shared human connection in an effortless silhouette.",
    "details": [
      "100% cotton canvas",
      "36 × 38 × 12 cm",
      "Comfortable wide cotton handles",
      "Interior drop pocket",
      "Handwritten typography screen print",
      "Spot clean only"
    ],
    "material": "100% cotton canvas",
    "dimensions": "36 × 38 × 12 cm",
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Ecru / Unity Script"
    ],
    "imageTone": "cream",
    "isNew": true,
    "isSale": true,
    "stock": 88,
    "rating": 4.9,
    "reviewCount": 39,
    "bestFor": [
      "Mindful Living",
      "Daily Errands",
      "Yoga & Wellness"
    ],
    "seoTitle": "We Are All One Canvas Tote Bag (₹600) | Unity Slogan Tote | BAZZARO",
    "seoDescription": "Carry a message of unity with the We Are All One Tote for ₹600. Made with premium natural cotton canvas, spacious storage, and mindful hand-lettered print. Free shipping in India.",
    "keywords": [
      "we are all one tote 600",
      "unity slogan tote bag",
      "mindful canvas tote",
      "inspirational tote bag",
      "bazzaro unity bag"
    ]
  }
];

export const designTotes: Product[] = products;

export function toInrPrice(usdPrice: number): number {
  return 600;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string, subCategorySlug?: string): Product[] {
  if (categorySlug === "canvas") return products;
  return products.filter(
    (p) =>
      p.categorySlug === categorySlug &&
      (!subCategorySlug || p.subCategorySlug === subCategorySlug)
  );
}

export function getProductsByBrand(brandSlug: string): Product[] {
  return products.filter((p) => p.brandSlug === brandSlug);
}

export function getNewProducts(): Product[] {
  return products.filter((p) => p.isNew);
}

export function getSaleProducts(): Product[] {
  return products.filter((p) => p.isSale);
}

// ---------------------------------------------------------------------------
// Medusa-backed accessors.
// ---------------------------------------------------------------------------
export async function getProductsAsync(): Promise<Product[]> {
  if (!medusaEnabled) return products;
  const remote = await fetchMedusaProducts();
  return remote.length ? remote : products;
}

export async function getProductAsync(slug: string): Promise<Product | undefined> {
  const list = await getProductsAsync();
  return list.find((p) => p.slug === slug);
}

export async function getProductsByCategoryAsync(
  categorySlug: string,
  subCategorySlug?: string
): Promise<Product[]> {
  const list = await getProductsAsync();
  if (categorySlug === "canvas") return list;
  return list.filter(
    (p) =>
      p.categorySlug === categorySlug &&
      (!subCategorySlug || p.subCategorySlug === subCategorySlug)
  );
}

export async function getProductsByBrandAsync(brandSlug: string): Promise<Product[]> {
  const list = await getProductsAsync();
  return list.filter((p) => p.brandSlug === brandSlug);
}
