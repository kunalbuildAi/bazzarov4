import { Product } from "@/lib/types";
import { fetchWordPressProducts } from "@/lib/wordpress";
import { matchesCatalogueCategory } from "@/lib/catalogueCategory";
import productEditorialCopy from "./productEditorialCopy.json";
import retiredProductSlugs from "./retiredProductSlugs.json";
import { releasedPhoto, isCataloguePhotoReady } from "@/lib/productPhotos";

const oneSize = ["One Size"];
const retiredSlugs = new Set<string>(retiredProductSlugs);

const editorialProducts: Product[] = [
  {
    slug: "croissant-dome-hoops",
    name: "Croissant Dôme Chunky Hoops",
    price: 1199,
    compareAtPrice: 2199,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "Our signature French-inspired croissant dôme hoops sculpted with bold fluted ridges. Engineered with a hollow core for featherlight, all-day earlobe comfort.",
    details: [
      "Surgical 316L Stainless Steel (Long-lasting & Fade-resistant)",
      "Surgical-grade 316L stainless steel core",
      "Ergonomic hollow-form casting (only 6.8g per pair)",
      "Secure click-top snap bar closure",
      "100% Waterproof, sweatproof & anti-tarnish"
    ],
    material: "Surgical 316L Stainless Steel",
    dimensions: "24 × 10 mm",
    sizes: ["One Size"],
    colors: ["Gold-Tone"],
    imageTone: "cream",
    isNew: true,
    stock: 28,
    bestFor: ["Everyday Luxury", "Office to Evening", "Sensitive Lobes"],
    seoTitle: "Croissant Dôme Chunky Hoops | Waterproof 316L Stainless Steel | BAZZARO",
    seoDescription: "Shop our iconic Croissant Dôme chunky hoop earrings in waterproof 316L stainless steel. Anti-tarnish, featherlight hollow construction, and skin-safe.",
    keywords: [
      "croissant hoop earrings",
      "chunky gold-tone hoops",
      "anti tarnish earrings",
      "waterproof gold-tone huggies",
      "french dome hoops",
      "hypoallergenic earrings india"
    ]
  },
  {
    slug: "corda-braided-rope-hoops",
    name: "Corda Braided Rope Hoops",
    price: 999,
    compareAtPrice: 1850,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "Tactile braided maritime cord hoops finished in satin-brushed waterproof 316L stainless steel. A rich nautical rope texture that pairs with basic denim and crisp linen tailoring.",
    details: [
      "Surgical-Grade 316L Stainless Steel (Anti-Tarnish Finish)",
      "Intertwined helical rope cable design",
      "Sturdy click-hinge closure with audible lock",
      "316L stainless steel; check suitability for metal sensitivities",
      "Sweat, water, and humidity resilient"
    ],
    material: "Surgical 316L Stainless Steel",
    dimensions: "22 × 5 mm",
    sizes: ["One Size"],
    colors: ["Gold-Tone"],
    imageTone: "cream",
    isNew: true,
    stock: 32,
    bestFor: ["Daily Stacking", "Casual Tailoring", "Second Piercing"],
    seoTitle: "Corda Braided Rope Hoop Earrings in Stainless Steel | BAZZARO",
    seoDescription: "Discover Corda twisted rope hoop earrings crafted in waterproof 316L stainless steel. Waterproof, anti-tarnish texture with secure click-lock closure.",
    keywords: [
      "twisted rope hoop earrings",
      "braided gold-tone hoops",
      "rope texture earrings",
      "waterproof hoops",
      "anti tarnish jewelry",
      "daily wear gold-tone earrings"
    ]
  },
  {
    slug: "astraea-star-hoops",
    name: "Astraea Hexagonal Star Hoops",
    price: 949,
    compareAtPrice: 1750,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "An architectural, celestial hoop sculpted into an undulating six-point star. Geometric facets catch ambient candlelight and daylight with dynamic brilliance.",
    details: [
      "Surgical 316L Stainless Steel with Anti-Tarnish Finish",
      "Sculpted hexagonal star contour with softened inner rims",
      "Hinged click-in post closure",
      "Featherlight 4.2g pair weight for zero ear fatigue",
      "100% Waterproof, rust-proof & anti-tarnish"
    ],
    material: "Surgical 316L Stainless Steel",
    dimensions: "26 × 26 mm",
    sizes: ["One Size"],
    colors: ["Gold-Tone"],
    imageTone: "cream",
    isNew: true,
    stock: 24,
    bestFor: ["Celestial Stacks", "Weekend Brunches", "Conversational Styling"],
    seoTitle: "Astraea Hexagonal Star Hoop Earrings in Stainless Steel | BAZZARO",
    seoDescription: "Shop Astraea geometric star hoop earrings in radiant waterproof 316L stainless steel. Anti-tarnish, featherlight celestial contour designed for daily comfort.",
    keywords: [
      "star hoop earrings",
      "celestial gold-tone hoops",
      "geometric earrings",
      "wavy star huggies",
      "anti tarnish earrings",
      "minimalist gold-tone jewelry"
    ]
  },
  {
    slug: "caviar-beaded-hoops",
    name: "Caviar Granulated Beaded Hoops",
    price: 999,
    compareAtPrice: 1800,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "A continuous garland of hand-sculpted micro spheres inspired by classical granulation techniques. Adds dimension and tactile depth to any curated ear stack.",
    details: [
      "Surgical 316L Stainless Steel with Anti-Tarnish Finish",
      "Continuous spherical caviar bead contour",
      "Smooth polished inner rim preventing fabric snags",
      "Reinforced click-clasp closure",
      "Waterproof & sweat resistant e-coat"
    ],
    material: "Surgical 316L Stainless Steel",
    dimensions: "20 × 4 mm",
    sizes: ["One Size"],
    colors: ["Gold-Tone"],
    imageTone: "cream",
    isNew: true,
    stock: 30,
    bestFor: ["Ear Stacking", "Textured Layering", "Daily Comfort"],
    seoTitle: "Caviar Granulated Beaded Hoops in Stainless Steel | BAZZARO",
    seoDescription: "Expand your ear stack with Caviar beaded hoop earrings in waterproof 316L stainless steel. Dotted sphere texture, waterproof finish, and hypoallergenic titanium post.",
    keywords: [
      "beaded hoop earrings",
      "caviar gold-tone hoops",
      "dotted hoop earrings",
      "granulated gold-tone huggies",
      "waterproof earrings india",
      "anti tarnish jewelry"
    ]
  },
  {
    slug: "goccia-teardrop-hoops",
    name: "Goccia Molten Teardrop Hoops",
    price: 1299,
    compareAtPrice: 2400,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "A bold, sculptural waterdrop silhouette cast in waterproof waterproof 316L stainless steel. High-volume form crafted with a lightweight hollow interior that never pulls on the lobe.",
    details: [
      "Surgical 316L Stainless Steel (100% Anti-Tarnish)",
      "Fluid molten teardrop shape with mirror lustre",
      "Ultra-lightweight hollow-formed structure (5.8g/ear)",
      "Hypoallergenic titanium post with snap-tight lock",
      "Anti-oxidation coating tested against water and perfume"
    ],
    material: "Surgical 316L Stainless Steel",
    dimensions: "30 × 16 mm",
    sizes: ["One Size"],
    colors: ["Gold-Tone"],
    imageTone: "cream",
    isNew: true,
    stock: 22,
    bestFor: ["Statement Minimalist", "Modern Evening", "High Fashion Silhouette"],
    seoTitle: "Goccia Chunky Teardrop Hoop Earrings in Stainless Steel | BAZZARO",
    seoDescription: "Shop Goccia chunky teardrop hoop earrings in waterproof 316L stainless steel. Sculptural molten droplet contour, hollow featherlight build, and anti-tarnish guarantee.",
    keywords: [
      "chunky teardrop earrings",
      "teardrop hoop earrings",
      "waterdrop gold-tone earrings",
      "bottega style teardrop hoops",
      "anti tarnish statement hoops",
      "anti-tarnish stainless steel earrings"
    ]
  },
  {
    slug: "aurelia-tubular-hoops",
    name: "Aurelia Polished Tubular Hoops",
    price: 899,
    compareAtPrice: 1600,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "The definitive everyday round hoop. Clean 3mm tubular contour finished to a radiant high polish that pairs with gold-tone necklaces and wrist cuffs.",
    details: [
      "Surgical 316L Stainless Steel with Anti-Tarnish Finish",
      "25mm diameter: perfectly proportioned medium drop",
      "Precision latch-back closure with security click",
      "Balanced hollow core weighing only 3.8g pair",
      "Waterproof & anti-tarnish lifetime lustre"
    ],
    material: "Surgical 316L Stainless Steel",
    dimensions: "25 mm diameter × 3 mm tube",
    sizes: ["One Size"],
    colors: ["Gold-Tone"],
    imageTone: "cream",
    isNew: true,
    stock: 36,
    bestFor: ["Everyday Uniform", "Desk to Dinner", "Capsule Wardrobe"],
    seoTitle: "Aurelia Classic Polished Tubular Hoops in Stainless Steel | BAZZARO",
    seoDescription: "Aurelia tubular gold-tone hoop earrings in waterproof 316L stainless steel. 25mm medium diameter, ultra-smooth mirror finish, and hypoallergenic daily comfort.",
    keywords: [
      "everyday gold-tone hoop earrings",
      "classic tubular hoops",
      "medium gold-tone hoops",
      "minimalist hoop earrings",
      "anti tarnish gold-tone hoops",
      "hypoallergenic earrings"
    ]
  },
  {
    slug: "solis-station-hoops",
    name: "Solis Orbit Station Bead Hoops",
    price: 1099,
    compareAtPrice: 2000,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "An airy 32mm architectural wire hoop punctuated by spaced sphere stations. Captures an orbital solar rhythm that turns with your gestures.",
    details: [
      "Surgical 316L Stainless Steel with Anti-Tarnish Finish",
      "Spaced spherical bead stations welded by hand",
      "Lightweight wire construction (zero lobe strain)",
      "Secure hinge-and-notch closure",
      "Hypoallergenic and sweat resistant"
    ],
    material: "Surgical 316L Stainless Steel",
    dimensions: "32 mm diameter",
    sizes: ["One Size"],
    colors: ["Gold-Tone"],
    imageTone: "cream",
    isNew: true,
    stock: 25,
    bestFor: ["Architectural Styling", "Dinner Dates", "Everyday Basics"],
    seoTitle: "Solis Orbit Station Bead Hoop Earrings in Stainless Steel | BAZZARO",
    seoDescription: "Shop Solis station bead hoop earrings in waterproof 316L stainless steel. 32mm orbital wire accented with floating sphere beads, anti-tarnish and featherlight.",
    keywords: [
      "station bead hoop earrings",
      "beaded circle earrings",
      "large gold-tone hoop earrings",
      "orbital bead hoops",
      "anti tarnish earrings",
      "contemporary gold-tone jewelry"
    ]
  },
  {
    slug: "riviera-ribbed-huggies",
    name: "Riviera Mini Ribbed Huggies",
    price: 799,
    compareAtPrice: 1499,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "Petite coin-edge ribbed huggies designed to sit snug against the earlobe. The ultimate low-profile piece for everyday wear, sleeping, and second piercings.",
    details: [
      "Surgical 316L Stainless Steel (100% Anti-Tarnish)",
      "Fine vertical fluted ribbing across the face",
      "Snug clicker closure with recessed hinge",
      "Curved post engineered for sleeping comfort",
      "Gold-tone 316L stainless steel finish"
    ],
    material: "Surgical 316L Stainless Steel",
    dimensions: "14 × 6 mm",
    sizes: ["One Size"],
    colors: ["Gold-Tone"],
    imageTone: "cream",
    isNew: true,
    stock: 42,
    bestFor: ["Second Piercings", "Sleep-in Huggies", "Daily Minimalist"],
    seoTitle: "Riviera Mini Ribbed Huggie Earrings in Stainless Steel | BAZZARO",
    seoDescription: "Shop Riviera mini ribbed huggie earrings in waterproof 316L stainless steel. Petite 14mm textured cuff huggies, anti-tarnish, comfortable enough to sleep in.",
    keywords: [
      "ribbed huggie earrings",
      "small chunky huggies",
      "second piercing earrings",
      "textured gold-tone huggie",
      "waterproof huggies",
      "anti tarnish earrings india"
    ]
  },
  {
    slug: "quadra-hammered-studs",
    name: "Quadra Hammered Molten Studs",
    price: 899,
    compareAtPrice: 1650,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "A brutalist square plaque with chiseled, hand-hammered relief that catches shifting light. Worn diamond-oriented for a sharp, modern sculptural profile.",
    details: [
      "Hand-chiseled 316L Surgical Stainless Steel",
      "Organic rippled topography reflecting low evening light",
      "Sturdy surgical steel post with comfort silicone backing",
      "Flat back sits flush against the ear",
      "Hypoallergenic & anti-tarnish protected"
    ],
    material: "Surgical 316L Stainless Steel",
    dimensions: "18 × 18 mm",
    sizes: ["One Size"],
    colors: ["Gold-Tone"],
    imageTone: "cream",
    isNew: true,
    stock: 26,
    bestFor: ["Artisan Statement", "Silk Shirts", "Contemporary Formal"],
    seoTitle: "Quadra Hammered Molten Square Studs in Stainless Steel | BAZZARO",
    seoDescription: "Shop Quadra hand-hammered molten square stud earrings in waterproof 316L stainless steel. Brutalist geometric plate with rich light reflection and hypoallergenic post.",
    keywords: [
      "hammered square earrings",
      "brutalist gold-tone studs",
      "molten plate earrings",
      "textured stud earrings",
      "statement gold-tone studs",
      "anti tarnish jewelry"
    ]
  },
  {
    slug: "solaris-fan-tassel-drops",
    name: "Solaris Fan Palm Cascade Drops",
    price: 1399,
    compareAtPrice: 2600,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "Radiant Art-Deco fan palm studs suspending five liquid micro-curb chain tassels. Cascades down the neck with fluid kinetic drama that turns heads at every celebration.",
    details: [
      "Surgical 316L Stainless Steel",
      "Openwork radiant sunburst palm crown",
      "Fine 55mm liquid curb chain fringe",
      "Lightweight open stamped metal (no neck/ear strain)",
      "Hypoallergenic titanium post with oversized backings"
    ],
    material: "Surgical 316L Stainless Steel",
    dimensions: "65 × 22 mm",
    sizes: ["One Size"],
    colors: ["Gold-Tone"],
    imageTone: "cream",
    isNew: true,
    stock: 19,
    bestFor: ["Cocktail Evenings", "Festive Celebrations", "Dramatic Movement"],
    seoTitle: "Solaris Fan Palm Tassel Drop Earrings in Stainless Steel | BAZZARO",
    seoDescription: "Shop Solaris fan palm tassel drop earrings in waterproof 316L stainless steel. Radiant sunburst openwork with cascading liquid chain fringes for festive occasions.",
    keywords: [
      "gold-tone tassel drop earrings",
      "chain fringe earrings",
      "sunburst drop earrings",
      "art deco palm earrings",
      "statement party earrings",
      "anti tarnish drops"
    ]
  },
  {
    slug: "fleur-baroque-pearl-drops",
    name: "Fleur Baroque Pearl Tiered Drops",
    price: 1499,
    compareAtPrice: 2800,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "Two tiers of hand-hammered organic flower petals sculpted in waterproof 316L stainless steel, centered with a luminous genuine freshwater baroque pearl. The ultimate wedding & festive heirloom.",
    details: [
      "Hand-sculpted Surgical 316L Stainless Steel",
      "Cultured genuine freshwater baroque pearls",
      "Tiered articulated jump rings for graceful sway",
      "Satin-brushed petal texturing that never shows fingerprints",
      "Skin-safe hypoallergenic surgical post"
    ],
    material: "Surgical 316L Stainless Steel & Natural Freshwater Baroque Pearl",
    dimensions: "52 × 24 mm",
    sizes: ["One Size"],
    colors: ["Gold-Tone & Pearl Ivory"],
    imageTone: "cream",
    isNew: true,
    stock: 16,
    bestFor: ["Wedding Guest", "Festive Silk Sarees", "Atelier Gifting"],
    seoTitle: "Fleur Tiered Petal Baroque Pearl Drop Earrings | BAZZARO",
    seoDescription: "Shop Fleur tiered floral baroque pearl drop earrings in waterproof 316L stainless steel. Hand-carved organic petals with luminous natural pearls for festive elegance.",
    keywords: [
      "flower pearl drop earrings",
      "baroque pearl earrings",
      "floral statement earrings",
      "wedding guest earrings",
      "gold-tone pearl drops",
      "anti tarnish jewelry"
    ]
  },
  {
    slug: "nocturne-onyx-blossom-drops",
    name: "Nocturne Onyx Blossom Fringe Drops",
    price: 1399,
    compareAtPrice: 2650,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "A dramatic fusion of hand-finished midnight black enamel petals and radiant waterproof 316L stainless steel. Cascading fine chain tassels create a striking contrast against bare shoulders.",
    details: [
      "Surgical 316L Stainless Steel with rich midnight black enamel",
      "Five-petal floral stud with articulated chain drop",
      "60mm cascading liquid fringe that glides smoothly",
      "Balanced center of gravity preventing ear tilt",
      "Anti-tarnish and fragrance resistant"
    ],
    material: "Surgical 316L Stainless Steel with Hand-Applied Midnight Enamel",
    dimensions: "62 × 20 mm",
    sizes: ["One Size"],
    colors: ["Gold-Tone & Midnight Onyx"],
    imageTone: "cream",
    isNew: true,
    stock: 18,
    bestFor: ["Black Tie", "Contemporary Fusion", "Evening Glamour"],
    seoTitle: "Nocturne Onyx Blossom Fringe Drop Earrings in Stainless Steel | BAZZARO",
    seoDescription: "Shop Nocturne black onyx flower fringe drop earrings in waterproof 316L stainless steel. Contrast midnight petals with cascading gold-tone tassels for evening wear.",
    keywords: [
      "black onyx flower earrings",
      "floral fringe drop earrings",
      "gold-tone tassel earrings",
      "evening drop earrings",
      "statement floral earrings",
      "anti tarnish jewellery"
    ]
  },
  {
    slug: "palma-monstera-drops",
    name: "Palma Monstera Botanical Drops",
    price: 1199,
    compareAtPrice: 2200,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "Articulated tropical Monstera deliciosa leaves cast in brushed waterproof 316L stainless steel. Naturalistic open cutouts let the breeze pass through while weighing just 5.4g per ear.",
    details: [
      "Surgical 316L Stainless Steel with Anti-Tarnish Finish",
      "Two-piece articulated drop for kinetic motion",
      "Botanical cutouts precisely laser-etched and hand-polished",
      "Satin-brushed warm lustre resisting scratches",
      "Hypoallergenic titanium post with stabilizing clutch"
    ],
    material: "Surgical 316L Stainless Steel",
    dimensions: "48 × 22 mm",
    sizes: ["One Size"],
    colors: ["Gold-Tone"],
    imageTone: "cream",
    isNew: true,
    stock: 22,
    bestFor: ["Tropical Vacations", "Summer Linens", "Botanical Lovers"],
    seoTitle: "Palma Monstera Leaf Drop Earrings in Stainless Steel | BAZZARO",
    seoDescription: "Shop Palma monstera leaf botanical drop earrings in waterproof 316L stainless steel. Articulated tropical foliage with airy cutouts and hypoallergenic comfort.",
    keywords: [
      "monstera leaf earrings",
      "tropical leaf earrings",
      "botanical gold-tone jewellery",
      "statement leaf earrings",
      "anti tarnish drops",
      "resort wear earrings"
    ]
  },
  {
    slug: "helios-sunburst-drops",
    name: "Helios Sunburst Halo Drops",
    price: 1299,
    compareAtPrice: 2450,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "Intricate filigree solar rays emanate from an open circular halo, suspended from a sculpted fan stud. An ethereal talisman inspired by the energy of the sun.",
    details: [
      "Surgical 316L Stainless Steel (100% Anti-Tarnish)",
      "Openwork halo letting light radiate through",
      "Articulated two-tier drop for fluid swing",
      "Ultra-thin hollow sheet metal for all-day comfort",
      "Nickel-free and skin-friendly"
    ],
    material: "Surgical 316L Stainless Steel",
    dimensions: "45 × 30 mm",
    sizes: ["One Size"],
    colors: ["Gold-Tone"],
    imageTone: "cream",
    isNew: true,
    stock: 20,
    bestFor: ["Festive Receptions", "Statement Styling", "Warm Tone Glow"],
    seoTitle: "Helios Sunburst Halo Drop Earrings in Stainless Steel | BAZZARO",
    seoDescription: "Discover Helios sunburst halo drop earrings in waterproof 316L stainless steel. Openwork solar rays and filigree medallion designed for lightweight festive elegance.",
    keywords: [
      "sunburst drop earrings",
      "celestial chandelier earrings",
      "halo drop earrings",
      "openwork gold-tone earrings",
      "festive earrings india",
      "anti tarnish jewelry"
    ]
  },
  {
    slug: "lunaire-double-disc-drops",
    name: "Lunaire Double Molten Disc Drops",
    price: 1199,
    compareAtPrice: 2250,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "Two articulated liquid metal discs with hand-hammered concave contours that dance in the light. A brutalist, organic silhouette designed for the modern minimalist.",
    details: [
      "Surgical 316L Stainless Steel (100% Anti-Tarnish)",
      "Hand-chiseled molten disc surface",
      "Articulated link between discs for fluid motion",
      "Concave profile providing dynamic light reflection",
      "Friction post with comfort backing"
    ],
    material: "Surgical 316L Stainless Steel",
    dimensions: "44 × 22 mm",
    sizes: ["One Size"],
    colors: ["Gold-Tone"],
    imageTone: "cream",
    isNew: true,
    stock: 25,
    bestFor: ["Art Gallery Brunches", "Minimalist Tailoring", "Daily Statement"],
    seoTitle: "Lunaire Double Molten Disc Drop Earrings in Stainless Steel | BAZZARO",
    seoDescription: "Shop Lunaire double molten disc drop earrings in waterproof 316L stainless steel. Fluid articulated circular discs with organic light reflection and featherlight wear.",
    keywords: [
      "hammered disc drop earrings",
      "double circle gold-tone earrings",
      "molten coin drops",
      "liquid gold-tone earrings",
      "contemporary gold-tone jewellery",
      "anti tarnish drops"
    ]
  },
  {
    slug: "astral-solar-medallion-drops",
    name: "Astral Solar Medallion Drops",
    price: 1249,
    compareAtPrice: 2350,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "An engraved cosmic talisman depicting the sun and crescent moon united inside a sculpted gold-tone medallion ring. A poetic balance of solar warmth and lunar grace.",
    details: [
      "Surgical 316L Stainless Steel with Anti-Tarnish Finish",
      "Detailed intaglio relief of celestial sun and crescent moon",
      "Floating open ring frame with articulated drop",
      "Soft satin patina resisting daily wear and fingerprints",
      "Hypoallergenic and fragrance resistant"
    ],
    material: "Surgical 316L Stainless Steel",
    dimensions: "46 × 26 mm",
    sizes: ["One Size"],
    colors: ["Gold-Tone"],
    imageTone: "cream",
    isNew: true,
    stock: 21,
    bestFor: ["Talismanic Meaning", "Boho Luxe Styling", "Thoughtful Gifting"],
    seoTitle: "Astral Solar & Moon Medallion Drop Earrings in Stainless Steel | BAZZARO",
    seoDescription: "Shop Astral celestial sun and moon medallion drop earrings in waterproof 316L stainless steel. Ancient talismanic symbol with modern openwork frame, anti-tarnish.",
    keywords: [
      "astral jewellery",
      "astral jewelry",
      "sun and moon drop earrings",
      "celestial medallion earrings",
      "talisman gold-tone earrings",
      "engraved coin drops",
      "astrology jewelry",
      "anti tarnish earrings"
    ]
  },
  {
    slug: "bold-sculpted-oval-huggies",
    name: "Bold Sculpted Oval Huggies",
    price: 1149,
    compareAtPrice: 2100,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "Chunky doorknocker oval hoops with a sleek elongated profile. Engineered with an innovative hollow core so you get the bold high-fashion silhouette without the weight.",
    details: [
      "Surgical-Grade 316L Stainless Steel (Anti-Tarnish Finish)",
      "Elongated oval huggie silhouette (28mm length)",
      "High-shine mirror polish that catches light from all angles",
      "Concealed click-lock hinge mechanism",
      "Featherlight 5.6g per pair: zero ear pull"
    ],
    material: "Surgical 316L Stainless Steel",
    dimensions: "28 × 18 mm",
    sizes: ["One Size"],
    colors: ["Gold-Tone"],
    imageTone: "cream",
    isNew: true,
    stock: 34,
    bestFor: ["Model Off-Duty", "Structured Blazers", "Bold Everyday Wear"],
    seoTitle: "Bold Sculpted Oval Huggie Earrings in Stainless Steel | BAZZARO",
    seoDescription: "Shop Bold Sculpted Oval Huggies in waterproof 316L stainless steel. Chunky elongated oval doorknocker contour with hollow featherlight comfort and secure snap closure.",
    keywords: [
      "chunky oval hoop earrings",
      "elongated huggie earrings",
      "doorknocker gold-tone hoops",
      "hollow lightweight hoops",
      "anti tarnish gold-tone hoops",
      "waterproof jewelry"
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
    "slug": "be-kind-tote",
    "name": "Be Kind Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "graphic-prints",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "A gentle hand-lettered \"Be Kind\" sentiment printed across cotton canvas: a positive, feel-good companion for everyday errands.",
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
    "bestFor": [
      "Daily Commute",
      "Weekend Market",
      "Thoughtful Gifting"
    ],
    "seoTitle": "Be Kind Canvas Tote Bag (₹600) | Hand Lettered Slogan Tote | BAZZARO",
    "seoDescription": "Spread positivity with the Be Kind Canvas Tote Bag for only ₹600. Pure natural cotton, sturdy double stitching, and hand-lettered script. Order your positive carry at BAZZARO.",
    "keywords": [
      "be kind tote bag 600",
      "inspirational tote bag",
      "positive slogan tote",
      "cotton canvas grocery bag",
      "bazzaro be kind"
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
    "description": "A vibrant English cottage garden in full bloom across cotton canvas: like carrying a fresh-cut bouquet wherever you wander.",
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
    "description": "A minimalist protective sigil and thoughtful \"Stay Safe\" motif on cotton canvas: quiet reassurance for every daily commute.",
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
    "slug": "we-are-all-won-tote",
    "name": "We Are All One Tote",
    "price": 600,
    "compareAtPrice": 1200,
    "currency": "INR",
    "categorySlug": "graphic-prints",
    "subCategorySlug": "everyday",
    "brandSlug": "bazzaro-studio",
    "description": "A calligraphic \"We Are All One\" statement over cotton canvas, celebrating unity and shared connection in a clean silhouette.",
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

// Editorial records are a browse-only fallback; static stock is never authoritative.
export const products: Product[] = editorialProducts.map(p => safeProductCopy({...p, stock: undefined})).filter(isCataloguePhotoReady);
export const designTotes: Product[] = products;

export function toInrPrice(usdPrice: number): number {
  return 600;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Merchandising style facets, shared by static and fetched catalogue queries. */
function matchesJewelleryStyle(product: Product, subCategorySlug?: string): boolean | undefined {
  if (!subCategorySlug) return undefined;
  const style = `${product.name} ${product.slug}`.toLowerCase();
  if (subCategorySlug === "hoop-earrings") return /\b(?:hoops?|huggies?)\b/.test(style);
  if (subCategorySlug === "huggie-earrings") return /\bhuggies?\b/.test(style);
  if (subCategorySlug === "drop-earrings") return /\bdrops?\b/.test(style);
  return undefined;
}

export function getProductsByCategory(categorySlug: string, subCategorySlug?: string): Product[] {
  if (categorySlug === "canvas") {
    return products.filter((p) => matchesCatalogueCategory(p, categorySlug) && (!subCategorySlug || p.subCategorySlug === subCategorySlug));
  }
  return products.filter(
    (p) =>
      p.categorySlug === categorySlug &&
      (!subCategorySlug ||
        (categorySlug === "jewellery"
          ? (matchesJewelleryStyle(p, subCategorySlug) ?? p.subCategorySlug === subCategorySlug)
          : p.subCategorySlug === subCategorySlug))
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
// WordPress/WooCommerce-backed accessors.
// ---------------------------------------------------------------------------
let serverCatalogueSnapshot: Promise<Product[]> | undefined;

// One authoritative catalogue snapshot per static build avoids inconsistent
// prices between templates and redundant calls to the commerce backend.
export async function getProductsAsync(): Promise<Product[]> {
  if (typeof window !== "undefined") return loadProducts();
  serverCatalogueSnapshot ??= loadProducts();
  return serverCatalogueSnapshot;
}

function omitUnverifiedMaterialClaims(value: string): string {
  return value
    .replace(/100%\s+nickel[- ]free,?\s*(?:lead[- ]free)?(?:\s+and\s+hypoallergenic)?/gi, "316L stainless steel")
    .replace(/nickel[- ]free,?\s*(?:lead[- ]free)?(?:\s+and\s+hypoallergenic)?/gi, "316L stainless steel")
    .replace(/nickel[- ]free\s*(?:and|&)\s*skin-friendly/gi, "316L stainless steel")
    .replace(/\b(?:100%\s+)?skin[- ]safe\s+/gi, "")
    .replace(/\b(?:100%\s+)?hypoallergenic\s*(?:and|&)\s*/gi, "")
    .replace(/\b(?:100%\s+)?hypoallergenic\s+/gi, "")
    .replace(/\b(?:100%\s+)?hypoallergenic\b/gi, "material suitability varies")
    .replace(/guaranteed\s+zero\s+green\s+skin/gi, "corrosion-resistant material")
    .replace(/100%\s+waterproof,?\s*(?:and|&)?\s*/gi, "")
    .replace(/GOTS[- ]certified/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}
function safeProductCopy(product: Product): Product {
  const draft = (productEditorialCopy as Record<string, {
    name:string; description:string; seoTitle:string; seoDescription:string; keyword:string|null;
    primaryImageAlt:string; primaryImagePath:string; reviewStatus:"image-mismatch"|"reference-review";
    sourceCategory:string; sourceDimensions:string|null; sourceCurrentName:string;
  }>)[product.slug];
  if (draft && draft.sourceCategory === product.categorySlug && draft.sourceDimensions === product.dimensions) {
    return {...product, name:draft.name, description:draft.description, seoTitle:draft.seoTitle, seoDescription:draft.seoDescription,
      keywords:draft.keyword ? [draft.keyword] : [], primaryImageAlt:releasedPhoto(product.slug)?.alt ?? draft.primaryImageAlt, primaryImagePath:releasedPhoto(product.slug)?.primary ?? draft.primaryImagePath,
      copyReviewStatus:draft.reviewStatus,
      // Original catalogue values remain in the source and review snapshot. The
      // new editorial display never promises unverified certification, coating,
      // material, fit, pockets or quality. Keep exact price, stock and identity.
      material:undefined, bestFor:undefined,
      details:draft.reviewStatus==="image-mismatch" ? ["Product imagery and specifications are being verified."] :
        [product.dimensions ? "Catalogue-listed dimensions: "+product.dimensions : "Measurements pending confirmation.",
         "Confirm composition and care instructions before purchase."]};
  }
  return {
    ...product,
    description: omitUnverifiedMaterialClaims(product.description),
    details: product.details.map(omitUnverifiedMaterialClaims),
    seoDescription: product.seoDescription ? omitUnverifiedMaterialClaims(product.seoDescription) : undefined,
    seoTitle: product.seoTitle ? omitUnverifiedMaterialClaims(product.seoTitle) : undefined,
    material: product.material ? omitUnverifiedMaterialClaims(product.material) : undefined,
    bestFor: product.bestFor?.map(omitUnverifiedMaterialClaims),
    keywords: product.keywords?.filter(k => !/hypoallergenic|nickel[- ]free|guaranteed zero/i.test(k)),
  };
}

async function loadProducts(): Promise<Product[]> {
  try {
    const remote = await fetchWordPressProducts();
    if (!remote.length) return products.map(p => safeProductCopy({...p, stock: undefined})).filter(isCataloguePhotoReady);
    // Base catalog from products.ts maintains rich editorial details & fine jewellery.
    const localMap = new Map<string, Product>(products.map((p) => [p.slug, {...p, stock: undefined}]));
    for (const r of remote) {
      if (!r || typeof r.slug !== "string" || retiredSlugs.has(r.slug) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.slug)) continue;
      const hasValidPrice = r.currency === "INR" && typeof r.price === "number" && Number.isFinite(r.price) && r.price > 0;
      const verifiedStock = hasValidPrice && typeof r.stock === "number" && Number.isFinite(r.stock) && r.stock >= 0 ? r.stock : undefined;
      if (localMap.has(r.slug)) {
        const local = localMap.get(r.slug)!;
        localMap.set(r.slug, {
          ...local,
          name: r.name || local.name,
          description: r.description || local.description,
          price: hasValidPrice ? r.price : local.price,
          compareAtPrice: r.compareAtPrice ?? local.compareAtPrice,
          stock: verifiedStock,
          isNew: r.isNew ?? local.isNew,
          isSale: r.isSale ?? local.isSale,
          material: r.material || local.material,
          dimensions: r.dimensions || local.dimensions,
          details: r.details?.length ? r.details : local.details,
          bestFor: r.bestFor?.length ? r.bestFor : local.bestFor,
          seoTitle: r.seoTitle || local.seoTitle,
          seoDescription: r.seoDescription || local.seoDescription,
          keywords: r.keywords?.length ? r.keywords : local.keywords,
        });
      } else {
        // New entries must carry an INR price and sufficient published product data.
        if (!hasValidPrice || typeof r.name !== "string" || !r.name.trim() ||
            typeof r.description !== "string" || !Array.isArray(r.details) ||
            !Array.isArray(r.sizes) || !Array.isArray(r.colors) ||
            typeof r.categorySlug !== "string" || typeof r.subCategorySlug !== "string" ||
            typeof r.brandSlug !== "string" || !["cream", "black"].includes(r.imageTone)) continue;
        localMap.set(r.slug, {...r, stock: verifiedStock});
      }
    }
    return Array.from(localMap.values()).map(safeProductCopy).filter(isCataloguePhotoReady);
  } catch {
    return products.map(p => safeProductCopy({...p, stock: undefined})).filter(isCataloguePhotoReady);
  }
}

export async function getProductAsync(slug: string): Promise<Product | undefined> {
  const list = await getProductsAsync();
  if (retiredSlugs.has(slug)) return undefined;
  return list.find((p) => p.slug === slug);
}

export async function getProductsByCategoryAsync(
  categorySlug: string,
  subCategorySlug?: string
): Promise<Product[]> {
  const list = await getProductsAsync();
  if (categorySlug === "canvas") {
    return list.filter((p) => matchesCatalogueCategory(p, categorySlug) && (!subCategorySlug || p.subCategorySlug === subCategorySlug));
  }
  return list.filter(
    (p) =>
      p.categorySlug === categorySlug &&
      (!subCategorySlug ||
        (categorySlug === "jewellery"
          ? (matchesJewelleryStyle(p, subCategorySlug) ?? p.subCategorySlug === subCategorySlug)
          : p.subCategorySlug === subCategorySlug))
  );
}

export async function getProductsByBrandAsync(brandSlug: string): Promise<Product[]> {
  const list = await getProductsAsync();
  return list.filter((p) => p.brandSlug === brandSlug);
}

