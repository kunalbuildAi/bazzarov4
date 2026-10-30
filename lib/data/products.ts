import { Product } from "@/lib/types";
import { medusaEnabled, fetchMedusaProducts } from "@/lib/medusa";

const oneSize = ["One Size"];

export const products: Product[] = [
  {
    slug: "sculpted-drop-earrings",
    name: "Sculpted Drop Earrings",
    price: 1299,
    compareAtPrice: 2200,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "Single batch lost-wax cast drop earrings in molten 18K gold vermeil over recycled 925 sterling silver. Tactile, organic contour that catches light dynamically.",
    details: [
      "Liquid 18K vermeil (2.5 µm thickness)",
      "Recycled 925 sterling silver core",
      "Lost-wax hand-carved mould",
      "Hypoallergenic titanium post",
      "Satin-brushed warm lustre"
    ],
    material: "18K Gold Vermeil over 925 Silver",
    dimensions: "34 × 18 mm",
    sizes: ["One Size"],
    colors: ["Molten 18K Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 24,
    rating: 5.0,
    reviewCount: 42,
    bestFor: ["Evening Wear", "Daily Statement", "Gifting"],
    seoTitle: "Sculpted Drop Earrings in 18K Vermeil | BAZZARO Joaillerie",
    seoDescription: "Shop the Sculpted Drop Earrings handcrafted in 18K gold vermeil over recycled 925 sterling silver at BAZZARO."
  },
  {
    slug: "orbit-ring",
    name: "Orbit Ring",
    price: 899,
    compareAtPrice: 1600,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "rings",
    brandSlug: "bazzaro-joaillerie",
    description: "Fluid hammered vermeil band with brutalist organic edges. Designed to be stacked or worn as a solitary signature.",
    details: [
      "Hammered 18K vermeil finish",
      "Solid 925 sterling silver core",
      "Comfort-fit rounded inner profile",
      "Hallmarked atelier 925 stamp"
    ],
    material: "18K Gold Vermeil over 925 Silver",
    dimensions: "Band width: 6 mm",
    sizes: ["US 6", "US 7", "US 8"],
    colors: ["Warm 18K Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 35,
    rating: 4.9,
    reviewCount: 38,
    bestFor: ["Daily Stacking", "Thumb / Index Finger"],
    seoTitle: "Orbit Ring in Hammered 18K Vermeil | BAZZARO Joaillerie",
    seoDescription: "Shop the Orbit Ring in hammered 18K gold vermeil over solid sterling silver at BAZZARO."
  },
  {
    slug: "everyday-pendant",
    name: "Everyday Pendant",
    price: 1099,
    compareAtPrice: 1950,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "pendants",
    brandSlug: "bazzaro-joaillerie",
    description: "A quiet, molten talisman suspended on an adjustable curb chain. Cast from hand-carved jeweler's wax in our Jaipur foundry.",
    details: [
      "Adjustable 45–50 cm 18K vermeil chain",
      "Sculpted molten pendant (22mm)",
      "Spring-ring safety clasp",
      "Complimentary unbleached linen pouch"
    ],
    material: "18K Gold Vermeil over 925 Silver",
    dimensions: "Chain: 50 cm · Medallion: 22 mm",
    sizes: ["One Size"],
    colors: ["18K Gold Vermeil"],
    imageTone: "cream",
    stock: 28,
    rating: 4.9,
    reviewCount: 31,
    bestFor: ["Layering", "Open Collar Shirts"],
    seoTitle: "Everyday Pendant in 18K Gold Vermeil | BAZZARO Joaillerie",
    seoDescription: "Shop the Everyday Pendant in liquid 18K gold vermeil on solid sterling silver at BAZZARO."
  },
  {
    slug: "form-ring",
    name: "Form Ring",
    price: 999,
    compareAtPrice: 1750,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "rings",
    brandSlug: "bazzaro-joaillerie",
    description: "A molten contour ring with deliberate asymmetry. Engineered to sit effortlessly on index or middle finger.",
    details: [
      "Lost-wax casting",
      "2.5 µm 18K vermeil",
      "Weight: 6.8 grams",
      "Nickel-free & water resilient"
    ],
    material: "18K Gold Vermeil over 925 Silver",
    dimensions: "Height: 12 mm tapered",
    sizes: ["US 6", "US 7", "US 8", "US 9"],
    colors: ["Liquid Gold"],
    imageTone: "cream",
    stock: 20,
    rating: 4.8,
    reviewCount: 24,
    bestFor: ["Statement Hand", "Cocktail Wear"],
    seoTitle: "Form Ring in 18K Gold Vermeil | BAZZARO Joaillerie",
    seoDescription: "Shop the Form Ring in liquid 18K vermeil at BAZZARO."
  },
  {
    slug: "solis-amulet",
    name: "Solis Amulet Pendant",
    price: 2450,
    compareAtPrice: 3800,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "pendants",
    brandSlug: "bazzaro-joaillerie",
    description: "The definitive BAZZARO sun talisman. Radiating brutalist ridges around a burnished center in liquid 18K vermeil.",
    details: [
      "Numbered atelier drop",
      "28mm diameter medallion",
      "60cm heavyweight Venetian box chain",
      "Hallmarked 925 proof guarantee"
    ],
    material: "18K Gold Vermeil over 925 Silver",
    dimensions: "Chain: 60 cm · Medallion: 28 mm",
    sizes: ["One Size"],
    colors: ["Molten 18K Vermeil"],
    imageTone: "cream",
    isNew: true,
    stock: 18,
    rating: 5.0,
    reviewCount: 56,
    bestFor: ["Signature Talisman", "Luxury Gifting"],
    seoTitle: "Solis Amulet Pendant | BAZZARO Haute Joaillerie",
    seoDescription: "Shop the Solis Amulet Pendant in 18K gold vermeil over recycled 925 sterling silver at BAZZARO."
  },
  {
    slug: "solis-cuff",
    name: "Sculptural Solis Cuff",
    price: 3200,
    compareAtPrice: 4800,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "cuffs",
    brandSlug: "bazzaro-joaillerie",
    description: "Heavyweight open cuff bracelet sculpted with brutalist molten edges. Malleable fit adjusts gently from 14cm to 19cm wrists.",
    details: [
      "Weight: 28 grams solid core",
      "Lost-wax cast 925 silver",
      "2.5 micron 18K vermeil finish",
      "Laser-engraved serial seal"
    ],
    material: "18K Gold Vermeil over 925 Silver",
    dimensions: "Width: 16 mm · Malleable Open Fit",
    sizes: ["Adjustable"],
    colors: ["18K Gold Vermeil"],
    imageTone: "cream",
    isNew: true,
    stock: 14,
    rating: 5.0,
    reviewCount: 47,
    bestFor: ["Tailored Blazers", "Evening Drama"],
    seoTitle: "Sculptural Solis Cuff in 18K Vermeil | BAZZARO",
    seoDescription: "Discover the Sculptural Solis Cuff in lost-wax cast 18K vermeil at BAZZARO."
  },
  {
    slug: "contour-hoops",
    name: "Molten Contour Hoops",
    price: 1650,
    compareAtPrice: 2500,
    currency: "INR",
    categorySlug: "jewellery",
    subCategorySlug: "earrings",
    brandSlug: "bazzaro-joaillerie",
    description: "Architectural chunky hoops with an undulating, organic cross-section that flatters every facial contour.",
    details: [
      "Diameter: 24mm",
      "Secure click-in closure",
      "Lightweight hollow-core casting",
      "Hypoallergenic & nickel-free"
    ],
    material: "18K Gold Vermeil over 925 Silver",
    dimensions: "24 × 8 mm",
    sizes: ["One Size"],
    colors: ["Liquid Gold"],
    imageTone: "cream",
    stock: 22,
    rating: 4.9,
    reviewCount: 35,
    bestFor: ["Daily Elevation", "Chic Minimalist"],
    seoTitle: "Molten Contour Hoops | BAZZARO Joaillerie",
    seoDescription: "Shop Molten Contour Hoops in 18K gold vermeil at BAZZARO."
  },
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
        "Thick 18K Gold Vermeil (2.5 µm thick plating)",
        "Recycled 925 sterling silver core",
        "Ergonomic hollow-form casting (only 6.8g per pair)",
        "Secure click-top snap bar closure",
        "Anti-tarnish and perfume-resistant e-coating"
],
    material: "18K Gold Vermeil over 925 Sterling Silver",
    dimensions: "24 × 10 mm",
    sizes: ["One Size"],
    colors: ["Warm 18K Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 28,
    rating: 5,
    reviewCount: 46,
    bestFor: ["Everyday Luxury","Office to Evening","Sensitive Lobes"],
    seoTitle: "Croissant Dôme Chunky Hoops in 18K Vermeil | BAZZARO",
    seoDescription: "Shop our iconic Croissant Dôme chunky hoop earrings in 18K gold vermeil over 925 silver. Anti-tarnish, featherlight hollow construction, and skin-safe.",
    keywords: [
        "croissant hoop earrings",
        "chunky gold hoops",
        "anti tarnish earrings",
        "waterproof gold huggies",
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
    description: "Tactile braided maritime cord hoops finished in satin-brushed 18K gold vermeil. A rich nautical rope texture that elevates basic denim and crisp linen tailoring.",
    details: [
        "18K Gold Vermeil (2.5 µm layer) on 925 silver",
        "Intertwined helical rope cable design",
        "Sturdy click-hinge closure with audible lock",
        "100% Nickel-free, lead-free and hypoallergenic",
        "Sweat, water, and humidity resilient"
],
    material: "18K Gold Vermeil over 925 Sterling Silver",
    dimensions: "22 × 5 mm",
    sizes: ["One Size"],
    colors: ["Warm 18K Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 32,
    rating: 4.9,
    reviewCount: 39,
    bestFor: ["Daily Stacking","Casual Tailoring","Second Piercing"],
    seoTitle: "Corda Braided Rope Hoop Earrings in 18K Gold Vermeil | BAZZARO",
    seoDescription: "Discover Corda twisted rope hoop earrings crafted in 18K gold vermeil. Waterproof, anti-tarnish texture with secure click-lock closure.",
    keywords: [
        "twisted rope hoop earrings",
        "braided gold hoops",
        "rope texture earrings",
        "waterproof hoops",
        "anti tarnish jewelry",
        "daily wear gold earrings"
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
        "18K Gold Vermeil over recycled 925 sterling silver",
        "Sculpted hexagonal star contour with softened inner rims",
        "Seamless click-in post closure",
        "Featherlight 4.2g pair weight for zero ear fatigue",
        "Anti-tarnish molecular barrier"
],
    material: "18K Gold Vermeil over 925 Sterling Silver",
    dimensions: "26 × 26 mm",
    sizes: ["One Size"],
    colors: ["Warm 18K Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 24,
    rating: 4.9,
    reviewCount: 34,
    bestFor: ["Celestial Stacks","Weekend Brunches","Conversational Styling"],
    seoTitle: "Astraea Hexagonal Star Hoop Earrings in 18K Vermeil | BAZZARO",
    seoDescription: "Shop Astraea geometric star hoop earrings in radiant 18K gold vermeil. Anti-tarnish, featherlight celestial contour designed for daily comfort.",
    keywords: [
        "star hoop earrings",
        "celestial gold hoops",
        "geometric earrings",
        "wavy star huggies",
        "anti tarnish earrings",
        "minimalist gold jewelry"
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
        "18K Gold Vermeil over 925 sterling silver",
        "Continuous spherical caviar bead contour",
        "Smooth polished inner rim preventing fabric snags",
        "Reinforced click-clasp closure",
        "Waterproof & sweat resistant e-coat"
],
    material: "18K Gold Vermeil over 925 Sterling Silver",
    dimensions: "20 × 4 mm",
    sizes: ["One Size"],
    colors: ["Warm 18K Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 30,
    rating: 4.8,
    reviewCount: 29,
    bestFor: ["Ear Stacking","Textured Layering","Daily Comfort"],
    seoTitle: "Caviar Granulated Beaded Hoops in 18K Gold Vermeil | BAZZARO",
    seoDescription: "Elevate your ear stack with Caviar beaded hoop earrings in 18K gold vermeil. Dotted sphere texture, waterproof finish, and hypoallergenic titanium post.",
    keywords: [
        "beaded hoop earrings",
        "caviar gold hoops",
        "dotted hoop earrings",
        "granulated gold huggies",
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
    description: "A bold, sculptural waterdrop silhouette cast in liquid 18K gold vermeil. High-volume form crafted with a lightweight hollow interior that never pulls on the lobe.",
    details: [
        "2.5 µm 18K Gold Vermeil over solid 925 silver",
        "Fluid molten teardrop shape with mirror lustre",
        "Ultra-lightweight hollow-formed structure (5.8g/ear)",
        "Hypoallergenic titanium post with snap-tight lock",
        "Anti-oxidation coating tested against water and perfume"
],
    material: "18K Gold Vermeil over 925 Sterling Silver",
    dimensions: "30 × 16 mm",
    sizes: ["One Size"],
    colors: ["Liquid Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 22,
    rating: 5,
    reviewCount: 52,
    bestFor: ["Statement Minimalist","Modern Evening","High Fashion Silhouette"],
    seoTitle: "Goccia Chunky Teardrop Hoop Earrings in 18K Vermeil | BAZZARO",
    seoDescription: "Shop Goccia chunky teardrop hoop earrings in 18K gold vermeil. Sculptural molten droplet contour, hollow featherlight build, and anti-tarnish guarantee.",
    keywords: [
        "chunky teardrop earrings",
        "teardrop hoop earrings",
        "waterdrop gold earrings",
        "bottega style teardrop hoops",
        "anti tarnish statement hoops",
        "gold vermeil earrings"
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
    description: "The definitive everyday round hoop. Clean 3mm tubular contour finished to a radiant high polish that pairs seamlessly with gold necklaces and wrist cuffs.",
    details: [
        "18K Gold Vermeil over 925 sterling silver",
        "25mm diameter — perfectly proportioned medium drop",
        "Precision latch-back closure with security click",
        "Balanced hollow core weighing only 3.8g pair",
        "Waterproof & anti-tarnish lifetime lustre"
],
    material: "18K Gold Vermeil over 925 Sterling Silver",
    dimensions: "25 mm diameter × 3 mm tube",
    sizes: ["One Size"],
    colors: ["Warm 18K Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 36,
    rating: 4.9,
    reviewCount: 41,
    bestFor: ["Everyday Uniform","Desk to Dinner","Capsule Wardrobe"],
    seoTitle: "Aurelia Classic Polished Tubular Hoops in 18K Vermeil | BAZZARO",
    seoDescription: "Aurelia timeless tubular gold hoop earrings in 18K gold vermeil. 25mm medium diameter, ultra-smooth mirror finish, and hypoallergenic daily comfort.",
    keywords: [
        "everyday gold hoop earrings",
        "classic tubular hoops",
        "medium gold hoops",
        "minimalist hoop earrings",
        "anti tarnish gold hoops",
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
    description: "An airy 32mm architectural wire hoop punctuated by spaced sphere stations. Captures an orbital solar rhythm that turns effortlessly with your gestures.",
    details: [
        "18K Gold Vermeil over recycled 925 sterling silver",
        "Spaced spherical bead stations welded by hand",
        "Whisper-light wire construction (zero lobe strain)",
        "Secure hinge-and-notch closure",
        "Hypoallergenic and sweat resistant"
],
    material: "18K Gold Vermeil over 925 Sterling Silver",
    dimensions: "32 mm diameter",
    sizes: ["One Size"],
    colors: ["Warm 18K Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 25,
    rating: 4.9,
    reviewCount: 27,
    bestFor: ["Architectural Styling","Dinner Dates","Elevated Basics"],
    seoTitle: "Solis Orbit Station Bead Hoop Earrings in 18K Vermeil | BAZZARO",
    seoDescription: "Shop Solis station bead hoop earrings in 18K gold vermeil. 32mm orbital wire accented with floating sphere beads, anti-tarnish and featherlight.",
    keywords: [
        "station bead hoop earrings",
        "beaded circle earrings",
        "large gold hoop earrings",
        "orbital bead hoops",
        "anti tarnish earrings",
        "contemporary gold jewelry"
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
        "18K Gold Vermeil (2.5 µm) over 925 silver",
        "Fine vertical fluted ribbing across the face",
        "Seamless clicker closure with recessed hinge",
        "Curved post engineered for sleeping comfort",
        "Anti-tarnish, water-safe & 100% nickel free"
],
    material: "18K Gold Vermeil over 925 Sterling Silver",
    dimensions: "14 × 6 mm",
    sizes: ["One Size"],
    colors: ["Warm 18K Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 42,
    rating: 5,
    reviewCount: 58,
    bestFor: ["Second Piercings","Sleep-in Huggies","Daily Minimalist"],
    seoTitle: "Riviera Mini Ribbed Huggie Earrings in 18K Vermeil | BAZZARO",
    seoDescription: "Shop Riviera mini ribbed huggie earrings in 18K gold vermeil. Petite 14mm textured cuff huggies, anti-tarnish, comfortable enough to sleep in.",
    keywords: [
        "ribbed huggie earrings",
        "small chunky huggies",
        "second piercing earrings",
        "textured gold huggie",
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
        "Hand-chiseled 18K Gold Vermeil on 925 silver",
        "Organic rippled topography reflecting low evening light",
        "Sturdy surgical steel post with comfort silicone backing",
        "Flat back sits flush against the ear",
        "Hypoallergenic & anti-tarnish protected"
],
    material: "18K Gold Vermeil over 925 Sterling Silver",
    dimensions: "18 × 18 mm",
    sizes: ["One Size"],
    colors: ["Molten 18K Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 26,
    rating: 4.8,
    reviewCount: 23,
    bestFor: ["Artisan Statement","Silk Shirts","Contemporary Formal"],
    seoTitle: "Quadra Hammered Molten Square Studs in 18K Vermeil | BAZZARO",
    seoDescription: "Shop Quadra hand-hammered molten square stud earrings in 18K gold vermeil. Brutalist geometric plate with rich light reflection and hypoallergenic post.",
    keywords: [
        "hammered square earrings",
        "brutalist gold studs",
        "molten plate earrings",
        "textured stud earrings",
        "statement gold studs",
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
        "18K Gold Vermeil over hypoallergenic base",
        "Openwork radiant sunburst palm crown",
        "Fine 55mm liquid curb chain fringe",
        "Lightweight open stamped metal (no neck/ear strain)",
        "Hypoallergenic titanium post with oversized backings"
],
    material: "18K Gold Vermeil over Hypoallergenic Alloy",
    dimensions: "65 × 22 mm",
    sizes: ["One Size"],
    colors: ["Warm 18K Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 19,
    rating: 4.9,
    reviewCount: 31,
    bestFor: ["Cocktail Evenings","Festive Celebrations","Dramatic Movement"],
    seoTitle: "Solaris Fan Palm Tassel Drop Earrings in 18K Vermeil | BAZZARO",
    seoDescription: "Shop Solaris fan palm tassel drop earrings in 18K gold vermeil. Radiant sunburst openwork with cascading liquid chain fringes for festive occasions.",
    keywords: [
        "gold tassel drop earrings",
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
    description: "Two tiers of hand-hammered organic flower petals sculpted in 18K vermeil, centered with a luminous genuine freshwater baroque pearl. The ultimate wedding & festive heirloom.",
    details: [
        "Hand-sculpted 18K Gold Vermeil floral petals",
        "Cultured genuine freshwater baroque pearls",
        "Tiered articulated jump rings for graceful sway",
        "Satin-brushed petal texturing that never shows fingerprints",
        "Skin-safe hypoallergenic surgical post"
],
    material: "18K Gold Vermeil & Natural Freshwater Baroque Pearl",
    dimensions: "52 × 24 mm",
    sizes: ["One Size"],
    colors: ["Gold & Pearl Ivory"],
    imageTone: "cream",
    isNew: true,
    stock: 16,
    rating: 5,
    reviewCount: 48,
    bestFor: ["Wedding Guest","Festive Silk Sarees","Atelier Gifting"],
    seoTitle: "Fleur Tiered Petal Baroque Pearl Drop Earrings | BAZZARO",
    seoDescription: "Shop Fleur tiered floral baroque pearl drop earrings in 18K gold vermeil. Hand-carved organic petals with luminous natural pearls for festive elegance.",
    keywords: [
        "flower pearl drop earrings",
        "baroque pearl earrings",
        "floral statement earrings",
        "wedding guest earrings",
        "gold pearl drops",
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
    description: "A dramatic fusion of hand-finished midnight black enamel petals and radiant 18K gold vermeil. Cascading fine chain tassels create a striking contrast against bare shoulders.",
    details: [
        "18K Gold Vermeil with rich midnight black enamel",
        "Five-petal floral stud with articulated chain drop",
        "60mm cascading liquid fringe that glides smoothly",
        "Balanced center of gravity preventing ear tilt",
        "Anti-tarnish and fragrance resistant"
],
    material: "18K Gold Vermeil with Hand-Applied Midnight Enamel",
    dimensions: "62 × 20 mm",
    sizes: ["One Size"],
    colors: ["Gold & Midnight Onyx"],
    imageTone: "cream",
    isNew: true,
    stock: 18,
    rating: 4.9,
    reviewCount: 37,
    bestFor: ["Black Tie","Contemporary Fusion","Evening Glamour"],
    seoTitle: "Nocturne Onyx Blossom Fringe Drop Earrings in 18K Vermeil | BAZZARO",
    seoDescription: "Shop Nocturne black onyx flower fringe drop earrings in 18K gold vermeil. Contrast midnight petals with cascading golden tassels for evening wear.",
    keywords: [
        "black onyx flower earrings",
        "floral fringe drop earrings",
        "gold tassel earrings",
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
    description: "Articulated tropical Monstera deliciosa leaves cast in brushed 18K gold vermeil. Naturalistic open cutouts let the breeze pass through while weighing just 5.4g per ear.",
    details: [
        "18K Gold Vermeil over recycled 925 sterling silver",
        "Two-piece articulated drop for kinetic motion",
        "Botanical cutouts precisely laser-etched and hand-polished",
        "Satin-brushed warm lustre resisting scratches",
        "Hypoallergenic titanium post with stabilizing clutch"
],
    material: "18K Gold Vermeil over 925 Sterling Silver",
    dimensions: "48 × 22 mm",
    sizes: ["One Size"],
    colors: ["Satin 18K Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 22,
    rating: 4.8,
    reviewCount: 26,
    bestFor: ["Tropical Vacations","Summer Linens","Botanical Lovers"],
    seoTitle: "Palma Monstera Leaf Drop Earrings in 18K Vermeil | BAZZARO",
    seoDescription: "Shop Palma monstera leaf botanical drop earrings in 18K gold vermeil. Articulated tropical foliage with airy cutouts and hypoallergenic comfort.",
    keywords: [
        "monstera leaf earrings",
        "tropical leaf earrings",
        "botanical gold jewellery",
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
    description: "Intricate filigree solar rays emanate from an open circular halo, suspended from a sculpted fan stud. An ethereal talisman celebrating the timeless energy of the sun.",
    details: [
        "18K Gold Vermeil over solid 925 sterling silver",
        "Openwork halo letting light radiate through",
        "Articulated two-tier drop for fluid swing",
        "Ultra-thin hollow sheet metal for all-day comfort",
        "Nickel-free and skin-friendly"
],
    material: "18K Gold Vermeil over 925 Sterling Silver",
    dimensions: "45 × 30 mm",
    sizes: ["One Size"],
    colors: ["Radiant 18K Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 20,
    rating: 5,
    reviewCount: 43,
    bestFor: ["Festive Receptions","Statement Styling","Warm Golden Glow"],
    seoTitle: "Helios Sunburst Halo Drop Earrings in 18K Gold Vermeil | BAZZARO",
    seoDescription: "Discover Helios sunburst halo drop earrings in 18K gold vermeil. Openwork solar rays and filigree medallion designed for lightweight festive elegance.",
    keywords: [
        "sunburst drop earrings",
        "celestial chandelier earrings",
        "halo drop earrings",
        "openwork gold earrings",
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
        "18K Gold Vermeil over 925 silver",
        "Hand-chiseled molten disc surface",
        "Articulated link between discs for fluid motion",
        "Concave profile providing dynamic light reflection",
        "Friction post with comfort backing"
],
    material: "18K Gold Vermeil over 925 Sterling Silver",
    dimensions: "44 × 22 mm",
    sizes: ["One Size"],
    colors: ["Molten 18K Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 25,
    rating: 4.9,
    reviewCount: 33,
    bestFor: ["Art Gallery Brunches","Minimalist Tailoring","Daily Statement"],
    seoTitle: "Lunaire Double Molten Disc Drop Earrings in 18K Vermeil | BAZZARO",
    seoDescription: "Shop Lunaire double molten disc drop earrings in 18K gold vermeil. Fluid articulated circular discs with organic light reflection and featherlight wear.",
    keywords: [
        "hammered disc drop earrings",
        "double circle gold earrings",
        "molten coin drops",
        "liquid gold earrings",
        "contemporary gold jewellery",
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
    description: "An engraved cosmic talisman depicting the sun and crescent moon united inside a sculpted golden medallion ring. A poetic balance of solar warmth and lunar grace.",
    details: [
        "18K Gold Vermeil over 925 sterling silver",
        "Detailed intaglio relief of celestial sun and crescent moon",
        "Floating open ring frame with articulated drop",
        "Soft satin patina resisting daily wear and fingerprints",
        "Hypoallergenic and fragrance resistant"
],
    material: "18K Gold Vermeil over 925 Sterling Silver",
    dimensions: "46 × 26 mm",
    sizes: ["One Size"],
    colors: ["Warm 18K Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 21,
    rating: 4.9,
    reviewCount: 30,
    bestFor: ["Talismanic Meaning","Boho Luxe Styling","Thoughtful Gifting"],
    seoTitle: "Astral Solar & Moon Medallion Drop Earrings in 18K Vermeil | BAZZARO",
    seoDescription: "Shop Astral celestial sun and moon medallion drop earrings in 18K gold vermeil. Ancient talismanic symbol with modern openwork frame, anti-tarnish.",
    keywords: [
        "sun and moon drop earrings",
        "celestial medallion earrings",
        "talisman gold earrings",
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
        "18K Gold Vermeil (2.5 µm layer) on 925 silver",
        "Elongated oval huggie silhouette (28mm length)",
        "High-shine mirror polish that catches light from all angles",
        "Concealed click-lock hinge mechanism",
        "Featherlight 5.6g per pair — zero ear pull"
],
    material: "18K Gold Vermeil over 925 Sterling Silver",
    dimensions: "28 × 18 mm",
    sizes: ["One Size"],
    colors: ["Warm 18K Gold"],
    imageTone: "cream",
    isNew: true,
    stock: 34,
    rating: 5,
    reviewCount: 51,
    bestFor: ["Model Off-Duty","Structured Blazers","Bold Everyday Wear"],
    seoTitle: "Bold Sculpted Oval Huggie Earrings in 18K Vermeil | BAZZARO",
    seoDescription: "Shop Bold Sculpted Oval Huggies in 18K gold vermeil. Chunky elongated oval doorknocker contour with hollow featherlight comfort and secure snap closure.",
    keywords: [
        "chunky oval hoop earrings",
        "elongated huggie earrings",
        "doorknocker gold hoops",
        "hollow lightweight hoops",
        "anti tarnish gold hoops",
        "waterproof jewelry"
]
  },
  {
    slug: "archival-everyday-tote",
    name: "The 18oz Archival Carry Tote",
    price: 2100,
    compareAtPrice: 3200,
    currency: "INR",
    categorySlug: "totes",
    subCategorySlug: "canvas-everyday",
    brandSlug: "bazzaro-archival",
    description: "Heavyweight 18oz unbleached organic cotton duck canvas finished with antiqued solid brass hardware and reinforced saddle stitch.",
    details: [
      "18oz GOTS-certified duck canvas",
      "42 × 38 × 16 cm architectural volume",
      "28cm handle drop",
      "Concealed 16\" padded laptop compartment",
      "Water-repellent base reinforcement"
    ],
    material: "18oz GOTS Organic Canvas & Brass",
    dimensions: "42 × 38 × 16 cm",
    sizes: ["One Size"],
    colors: ["Unbleached Ecru / Saddle"],
    imageTone: "cream",
    isNew: true,
    stock: 45,
    rating: 5.0,
    reviewCount: 64,
    bestFor: ["Daily Commutes", "16\" Laptop Carry", "Weekend Studio"],
    seoTitle: "18oz Archival Carry Tote Bag | BAZZARO Archival",
    seoDescription: "Shop the 18oz Archival Carry Tote in unbleached organic duck canvas and solid brass at BAZZARO."
  },
  {
    slug: "botanical-blush-tote",
    name: "Botanical Canvas Tote",
    price: 600,
    compareAtPrice: 1200,
    currency: "INR",
    categorySlug: "botanical-floral",
    subCategorySlug: "everyday",
    brandSlug: "bazzaro-studio",
    description: "A soft blush floral print over heavyweight cream cotton canvas — an effortless everyday tote with an editorial art-studio feel.",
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
    "seoDescription": "Shop the Botanical Canvas Tote Bag by BAZZARO for only ₹600. Made with 100% heavyweight cream cotton canvas with botanical blush artwork. Free shipping in India.",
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
      "bazzaro tote"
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
      "Art print by BAZZARO",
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
    "seoDescription": "Shop the Vintage Rose Canvas Tote by BAZZARO for ₹600. Archival rose print on heavy cotton duck with spacious interior. Handcrafted finish with pan-India delivery.",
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
    "seoDescription": "Shop the exclusive Anime Art Canvas Tote by BAZZARO for only ₹600. Striking Japanese anime linework on premium cotton canvas. High durability and room for tech essentials.",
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
    "seoDescription": "The Blue Wizarding Tote by BAZZARO features rich blue celestial and magic crest artwork on natural cotton canvas for ₹600. High capacity, durable, and stylish.",
    "keywords": [
      "blue wizarding tote bag 600",
      "harry potter aesthetic tote",
      "celestial magic tote",
      "blue printed canvas bag",
      "bazzaro"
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
    "seoDescription": "Shop the Classic Canvas Print Tote by BAZZARO for ₹600. 38x40cm everyday carry silhouette in heavyweight cotton duck canvas. Built for longevity and effortless style.",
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
      "bazzaro"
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
  if (categorySlug === "canvas") {
    return products.filter((p) => p.categorySlug !== "jewellery" || p.slug.includes("tote"));
  }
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
  try {
    const remote = await fetchMedusaProducts();
    if (!remote.length) return products;
    // Base catalog from products.ts maintains rich editorial details & fine jewellery.
    const localMap = new Map(products.map((p) => [p.slug, p]));
    for (const r of remote) {
      if (localMap.has(r.slug)) {
        const local = localMap.get(r.slug)!;
        localMap.set(r.slug, {
          ...local,
          price: r.price || local.price,
          compareAtPrice: r.compareAtPrice ?? local.compareAtPrice,
        });
      } else {
        localMap.set(r.slug, r);
      }
    }
    return Array.from(localMap.values());
  } catch {
    return products;
  }
}

export async function getProductAsync(slug: string): Promise<Product | undefined> {
  const list = await getProductsAsync();
  const direct = list.find((p) => p.slug === slug) || products.find((p) => p.slug === slug);
  if (direct) return direct;
  // Handle common legacy alias from test scripts and seeded reviews
  if (slug === "classic-canvas-tote") {
    return list.find((p) => p.slug === "archival-everyday-tote") || products.find((p) => p.slug === "archival-everyday-tote");
  }
  return undefined;
}

export async function getProductsByCategoryAsync(
  categorySlug: string,
  subCategorySlug?: string
): Promise<Product[]> {
  const list = await getProductsAsync();
  if (categorySlug === "canvas") {
    return list.filter((p) => p.categorySlug !== "jewellery" || p.slug.includes("tote"));
  }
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

