const fs = require('fs');
const path = require('path');

const ROOT_DIR = process.cwd();
const OUTPUT_DIR = path.join(ROOT_DIR, 'sorted_products');
const PUB_IMG_DIR = path.join(ROOT_DIR, 'public', 'images', 'products');
const NEW_FOLDER = path.join(ROOT_DIR, 'New folder');
const OLD_TOTES = path.join(ROOT_DIR, 'old totes');

// Category metadata
const CATEGORIES = {
  canvas: { name: 'Canvas', slug: 'canvas', desc: 'Heavyweight cotton duck canvas totes built for lifetime durability.' },
  leather: { name: 'Leather', slug: 'leather', desc: 'Full-grain and pebbled Italian leather totes that patina gracefully.' },
  'jute-eco': { name: 'Jute & Eco', slug: 'jute-eco', desc: 'Hand-woven natural jute and recycled cotton for sustainable utility.' },
  'nylon-technical': { name: 'Nylon & Technical', slug: 'nylon-technical', desc: 'Weather-resistant ripstop nylon totes engineered for all-conditions carry.' }
};

const BRANDS = {
  'bazzaro-studio': { name: 'BAZZARO Studio', tagline: 'Art-print and studio editions on heavy cotton canvas' },
  'north-atelier': { name: 'North Atelier', tagline: 'Sculpted leather goods with architectural precision' },
  'terra-weave': { name: 'Terra & Weave', tagline: 'Low-impact raw fibres woven by heritage craft communities' },
  'voyage-technical': { name: 'Voyage Technical', tagline: 'High-performance carry engineered for transit and erratic weather' }
};

// Source folder mapping for Studio Art Totes
const STUDIO_SOURCE_MAP = {
  'botanical-blush-tote': path.join(NEW_FOLDER, 'design 1'),
  'rosa-floral-tote': path.join(NEW_FOLDER, 'design 2 (3)'),
  'vintage-rose-tote': path.join(NEW_FOLDER, 'design 3'),
  'wildflower-tote': path.join(NEW_FOLDER, 'design 4'),
  'rustic-bloom-tote': path.join(NEW_FOLDER, 'design 5'),
  'penguin-parade-tote': path.join(NEW_FOLDER, 'penguin tote'),
  'anime-art-tote': path.join(OLD_TOTES, 'ani 1'),
  'manga-scene-tote': path.join(OLD_TOTES, 'ani 2'),
  'hogwarts-white-tote': path.join(OLD_TOTES, 'aop white harry design'),
  'be-kind-tote': path.join(OLD_TOTES, 'be kind to'),
  'hogwarts-blue-tote': path.join(OLD_TOTES, 'blue aop harry potter tote bag'),
  'chemistry-nerd-tote': path.join(OLD_TOTES, 'chemistry is mol'),
  'garden-bloom-tote': path.join(OLD_TOTES, 'flower'),
  'stay-safe-tote': path.join(OLD_TOTES, 'stay safe'),
  'classic-canvas-mockup-tote': path.join(OLD_TOTES, 'tote bag mockups'),
  'artists-canvas-mockup-tote': path.join(OLD_TOTES, 'tote bag mockups (1)'),
  'we-are-all-won-tote': path.join(OLD_TOTES, 'we are all won')
};

// All 49 products with full specifications, verified pricing, and high-impact SEO metadata
const PRODUCTS_RAW = [
  // ==========================================
  // Group 1: BAZZARO Studio Art Totes (17)
  // ==========================================
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'botanical-blush-tote',
    name: 'Botanical Canvas Tote',
    price: 2999,
    compareAtPrice: 5999,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'A soft blush floral print over heavyweight cream cotton canvas — an effortless everyday tote with an editorial art-studio feel.',
    details: [
      '100% heavyweight cotton canvas',
      '38 × 40 × 14 cm',
      'Reinforced box-stitched handles (28 cm drop)',
      'Interior zip compartment and slip pocket',
      'Exclusive screen-printed botanical illustration',
      'Spot clean with mild soap'
    ],
    material: '100% heavyweight cotton canvas',
    dimensions: '38 × 40 × 14 cm',
    sizes: ['One Size'],
    colors: ['Ecru / Blush Floral'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 85,
    rating: 4.9,
    reviewCount: 28,
    bestFor: ['Daily Errands', 'Art Galleries', 'Farmers Market'],
    seoTitle: 'Botanical Canvas Tote Bag | Handprinted Studio Tote | BAZZARO',
    metaDescription: 'Shop the Botanical Canvas Tote Bag by BAZZARO Studio. Made with 100% heavyweight cream cotton canvas featuring gentle botanical blush artwork. Free shipping in India.',
    keywords: ['botanical canvas tote', 'floral tote bag', 'cotton canvas tote bag', 'cream tote bag', 'designer canvas tote india']
  },
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'rosa-floral-tote',
    name: 'Rosa Floral Tote',
    price: 2999,
    compareAtPrice: 5999,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'Roses in muted vintage tones bloom across this roomy cream canvas tote, crafted for effortless daily carry and romantic charm.',
    details: [
      '100% heavyweight cotton canvas',
      '38 × 40 × 14 cm',
      'Reinforced shoulder webbing straps',
      'Interior slip pocket for quick access',
      'Archival fade-resistant pigment print',
      'Spot clean only'
    ],
    material: '100% heavyweight cotton canvas',
    dimensions: '38 × 40 × 14 cm',
    sizes: ['One Size'],
    colors: ['Ecru / Rosa Vintage'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 64,
    rating: 4.8,
    reviewCount: 22,
    bestFor: ['Weekend Outings', 'Floral Lovers', 'Book Lovers'],
    seoTitle: 'Rosa Floral Canvas Tote Bag | Vintage Botanical Tote | BAZZARO',
    metaDescription: 'The Rosa Floral Tote features heritage rose botanical illustration on premium ecru cotton canvas. Generous 38x40cm volume with reinforced handles. Order online at BAZZARO.',
    keywords: ['rosa floral tote', 'vintage rose tote bag', 'botanical tote bag', 'cotton canvas handbag', 'bazzaro studio tote']
  },
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'vintage-rose-tote',
    name: 'Vintage Rose Tote',
    price: 3199,
    compareAtPrice: 5999,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'A heritage rose print on heavyweight canvas gives this tote timeless, gallery-wall elegance with generous depth.',
    details: [
      '100% heavyweight cotton canvas',
      '38 × 40 × 14 cm',
      'Wide gusset for laptops and notebooks',
      'Interior dual slip pockets',
      'Art print by BAZZARO Studio',
      'Spot clean only'
    ],
    material: '100% heavyweight cotton canvas',
    dimensions: '38 × 40 × 14 cm',
    sizes: ['One Size'],
    colors: ['Ecru / Heritage Rose'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 50,
    rating: 5.0,
    reviewCount: 31,
    bestFor: ['Museum Days', 'Coffee Shops', 'Creative Work'],
    seoTitle: 'Vintage Rose Canvas Tote Bag | Heritage Floral Bag | BAZZARO',
    metaDescription: 'Shop the Vintage Rose Canvas Tote by BAZZARO Studio. Archival rose print on heavy cotton duck with spacious interior. Handcrafted finish with pan-India delivery.',
    keywords: ['vintage rose tote bag', 'heritage canvas tote', 'printed tote bag india', 'aesthetic tote bag', 'bazzaro canvas tote']
  },
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'wildflower-tote',
    name: 'Wildflower Tote',
    price: 2999,
    compareAtPrice: 5999,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'A loose meadow of scattered wildflowers printed across cream canvas — casual, sun-drenched and built for everyday carry.',
    details: [
      '100% cotton canvas',
      '38 × 40 × 14 cm',
      'Heavy-gauge cotton webbing handles',
      'Internal key hook and slip pouch',
      'Eco-friendly water-based inks',
      'Spot clean only'
    ],
    material: '100% cotton canvas',
    dimensions: '38 × 40 × 14 cm',
    sizes: ['One Size'],
    colors: ['Ecru / Meadow Wildflowers'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 72,
    rating: 4.8,
    reviewCount: 19,
    bestFor: ['Park Picnics', 'Casual Brunch', 'Everyday Commute'],
    seoTitle: 'Wildflower Canvas Tote Bag | Meadow Floral Print | BAZZARO',
    metaDescription: 'Discover the Wildflower Tote from BAZZARO. Cheerful wildflower meadow graphics printed on durable natural cotton canvas with wide shoulder drop. Shop online today.',
    keywords: ['wildflower tote bag', 'meadow floral tote', 'canvas shopping bag', 'natural cotton tote', 'summer tote bag']
  },
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'rustic-bloom-tote',
    name: 'Rustic Bloom Tote',
    price: 3199,
    compareAtPrice: 5999,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'Warm earth-toned florals on cream canvas with a hand-finished rustic feel, evoking ceramic studios and slow living.',
    details: [
      '100% heavyweight cotton canvas',
      '38 × 40 × 14 cm',
      'Reinforced bottom gusset',
      'Internal organizer pockets',
      'Artisan-crafted print finish',
      'Spot clean only'
    ],
    material: '100% heavyweight cotton canvas',
    dimensions: '38 × 40 × 14 cm',
    sizes: ['One Size'],
    colors: ['Ecru / Terracotta Bloom'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 45,
    rating: 4.9,
    reviewCount: 16,
    bestFor: ['Art Supplies', 'Weekend Getaway', 'Daily Essentials'],
    seoTitle: 'Rustic Bloom Canvas Tote Bag | Earth Tone Floral | BAZZARO',
    metaDescription: 'Embrace warm earth tones with the Rustic Bloom Canvas Tote. Built from heavy 16oz cotton canvas with reinforced base. Handcrafted luxury tote from BAZZARO.',
    keywords: ['rustic bloom tote', 'earth tone floral tote', 'heavyweight canvas tote', 'aesthetic canvas bag', 'bazzaro tote']
  },
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'penguin-parade-tote',
    name: 'Penguin Parade Tote',
    price: 2799,
    compareAtPrice: 5499,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'A charming illustrated penguin line-up on cream canvas for a delightful, conversation-starting everyday carry.',
    details: [
      '100% cotton canvas',
      '36 × 38 × 12 cm',
      'Reinforced seam construction',
      'Interior quick-grab phone pocket',
      'High-contrast non-toxic ink print',
      'Spot clean only'
    ],
    material: '100% cotton canvas',
    dimensions: '36 × 38 × 12 cm',
    sizes: ['One Size'],
    colors: ['Ecru / Penguin Monochrome'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 90,
    rating: 4.9,
    reviewCount: 42,
    bestFor: ['Casual Outings', 'Animal Lovers', 'Gift Giving'],
    seoTitle: 'Penguin Parade Tote Bag | Illustrated Animal Canvas Tote | BAZZARO',
    metaDescription: 'Add charm to your day with the Penguin Parade Tote Bag. Screen-printed playful penguins on durable ecru canvas. Lightweight, durable, and spacious. Buy now at BAZZARO.',
    keywords: ['penguin tote bag', 'animal print tote', 'cute canvas tote', 'illustrated tote bag', 'whimsical tote bag']
  },
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'anime-art-tote',
    name: 'Anime Art Tote',
    price: 2799,
    compareAtPrice: 5499,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'A striking illustrated anime scene in sharp monochrome linework across cream canvas — statement art for your daily journey.',
    details: [
      '100% cotton canvas',
      '36 × 38 × 12 cm',
      'Bar-tack reinforced stress points',
      'Interior slip pocket',
      'High-resolution archival print',
      'Spot clean only'
    ],
    material: '100% cotton canvas',
    dimensions: '36 × 38 × 12 cm',
    sizes: ['One Size'],
    colors: ['Ecru / Anime Ink'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 110,
    rating: 5.0,
    reviewCount: 54,
    bestFor: ['Anime Fans', 'College Campus', 'Creative Studios'],
    seoTitle: 'Anime Art Canvas Tote Bag | Japanese Illustration Carry | BAZZARO',
    metaDescription: 'Shop the exclusive Anime Art Canvas Tote by BAZZARO Studio. Striking Japanese anime linework on premium cotton canvas. High durability and room for your tech essentials.',
    keywords: ['anime tote bag', 'manga canvas tote', 'japanese anime tote bag', 'aesthetic anime merchandise', 'bazzaro anime bag']
  },
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'manga-scene-tote',
    name: 'Manga Scene Tote',
    price: 2799,
    compareAtPrice: 5499,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'A dynamic manga storyboard panel printed in rich graphic detail across durable cream canvas — carrying visual storytelling everywhere.',
    details: [
      '100% cotton canvas',
      '36 × 38 × 12 cm',
      'Reinforced box handles',
      'Interior phone & sunglasses pocket',
      'Deep black pigment printing',
      'Spot clean only'
    ],
    material: '100% cotton canvas',
    dimensions: '36 × 38 × 12 cm',
    sizes: ['One Size'],
    colors: ['Ecru / Manga Monochrome'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 95,
    rating: 4.9,
    reviewCount: 38,
    bestFor: ['Graphic Novel Fans', 'Campus Life', 'Everyday Carry'],
    seoTitle: 'Manga Scene Canvas Tote Bag | Comic Panel Art Bag | BAZZARO',
    metaDescription: 'Carry dynamic visual storytelling with the Manga Scene Tote Bag by BAZZARO. Heavy-duty cotton canvas featuring graphic manga art. Free delivery throughout India.',
    keywords: ['manga tote bag', 'comic book tote bag', 'monochrome canvas tote', 'graphic tote bag', 'anime manga accessories']
  },
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'hogwarts-white-tote',
    name: 'White Wizarding Tote',
    price: 2999,
    compareAtPrice: 5999,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'Subtle tone-on-tone magical world iconography across cream canvas — designed for fans who prefer understated elegance.',
    details: [
      '100% cotton canvas',
      '38 × 40 × 14 cm',
      'Comfortable 26 cm strap drop',
      'Interior zip pocket',
      'Subtle monochrome wizarding iconography',
      'Spot clean only'
    ],
    material: '100% cotton canvas',
    dimensions: '38 × 40 × 14 cm',
    sizes: ['One Size'],
    colors: ['Ecru / White Magic'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 80,
    rating: 4.8,
    reviewCount: 30,
    bestFor: ['Bookstore Visits', 'Library Runs', 'Understated Magic'],
    seoTitle: 'White Wizarding Tote Bag | Subtle Magic Fan Canvas Tote | BAZZARO',
    metaDescription: 'Understated and magical: The White Wizarding Tote features subtle mystical linework on natural ecru canvas. Spacious, durable, and sophisticated. Order online from BAZZARO.',
    keywords: ['wizarding tote bag', 'magic fan tote', 'minimalist wizard tote', 'subtle fandom tote bag', 'cream canvas tote']
  },
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'be-kind-tote',
    name: 'Be Kind Tote',
    price: 2799,
    compareAtPrice: 5499,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'A gentle hand-lettered "Be Kind" sentiment printed across cream canvas — a positive, feel-good companion for everyday errands.',
    details: [
      '100% cotton canvas',
      '36 × 38 × 12 cm',
      'Reinforced shoulder straps',
      'Interior drop pocket',
      'Inspirational hand-lettered typography',
      'Spot clean only'
    ],
    material: '100% cotton canvas',
    dimensions: '36 × 38 × 12 cm',
    sizes: ['One Size'],
    colors: ['Ecru / Charcoal Script'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 120,
    rating: 4.9,
    reviewCount: 47,
    bestFor: ['Daily Commute', 'Weekend Market', 'Thoughtful Gifting'],
    seoTitle: 'Be Kind Canvas Tote Bag | Hand Lettered Slogan Tote | BAZZARO',
    metaDescription: 'Spread positivity wherever you go with the Be Kind Canvas Tote Bag. Pure natural cotton, sturdy double stitching, and timeless script. Order your positive carry at BAZZARO.',
    keywords: ['be kind tote bag', 'inspirational tote bag', 'positive slogan tote', 'cotton canvas grocery bag', 'bazzaro be kind']
  },
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'hogwarts-blue-tote',
    name: 'Blue Wizarding Tote',
    price: 2999,
    compareAtPrice: 5999,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'Rich royal blue wizarding-world iconography and celestial motifs across cream canvas — a collector piece for fantasy enthusiasts.',
    details: [
      '100% cotton canvas',
      '38 × 40 × 14 cm',
      'Heavy-duty handles with box stitching',
      'Interior slip pocket',
      'Vibrant deep blue all-over print',
      'Spot clean only'
    ],
    material: '100% cotton canvas',
    dimensions: '38 × 40 × 14 cm',
    sizes: ['One Size'],
    colors: ['Ecru / Royal Blue Magic'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 75,
    rating: 5.0,
    reviewCount: 35,
    bestFor: ['Fantasy Lovers', 'Book Club', 'Daily Carry'],
    seoTitle: 'Blue Wizarding Canvas Tote Bag | Celestial Magic Tote | BAZZARO',
    metaDescription: 'The Blue Wizarding Tote by BAZZARO Studio features rich blue celestial and magic crest artwork on natural cotton canvas. High capacity, durable, and stylish.',
    keywords: ['blue wizarding tote bag', 'harry potter aesthetic tote', 'celestial magic tote', 'blue printed canvas bag', 'bazzaro studio']
  },
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'chemistry-nerd-tote',
    name: 'Chemistry Nerd Tote',
    price: 2799,
    compareAtPrice: 5499,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'Lab-bench molecular structures and chemistry schematics on cream canvas — witty, smart, and designed for STEM minds.',
    details: [
      '100% cotton canvas',
      '36 × 38 × 12 cm',
      'Reinforced shoulder drop straps',
      'Internal organizer slot for pens & notebook',
      'Crisp molecular chemistry graphic print',
      'Spot clean only'
    ],
    material: '100% cotton canvas',
    dimensions: '36 × 38 × 12 cm',
    sizes: ['One Size'],
    colors: ['Ecru / Molecular Blueprint'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 68,
    rating: 4.9,
    reviewCount: 29,
    bestFor: ['STEM Students', 'Science Teachers', 'Campus Commute'],
    seoTitle: 'Chemistry Nerd Tote Bag | Science Molecule Canvas Tote | BAZZARO',
    metaDescription: 'Celebrate science in style with the Chemistry Nerd Canvas Tote Bag. Accurate molecular formulas and scientific diagrams on sturdy cotton canvas. Buy at BAZZARO.',
    keywords: ['chemistry tote bag', 'science nerd tote', 'molecule canvas tote', 'stem gift bag', 'bazzaro science tote']
  },
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'garden-bloom-tote',
    name: 'Garden Bloom Tote',
    price: 2999,
    compareAtPrice: 5999,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'A vibrant English cottage garden in full bloom across cream canvas — like carrying a fresh-cut bouquet wherever you wander.',
    details: [
      '100% cotton canvas',
      '38 × 40 × 14 cm',
      'Generous 14 cm base gusset',
      'Interior drop pouch for valuables',
      'Multi-color delicate botanical linework',
      'Spot clean only'
    ],
    material: '100% cotton canvas',
    dimensions: '38 × 40 × 14 cm',
    sizes: ['One Size'],
    colors: ['Ecru / Garden Botanical'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 82,
    rating: 4.8,
    reviewCount: 25,
    bestFor: ['Flower Markets', 'Weekend Walks', 'Gift for Her'],
    seoTitle: 'Garden Bloom Canvas Tote Bag | Cottagecore Floral Tote | BAZZARO',
    metaDescription: 'Carry floral elegance with the Garden Bloom Canvas Tote. Lush cottage garden botanical illustrations printed on durable heavyweight canvas. Shop online at BAZZARO.',
    keywords: ['garden bloom tote', 'cottagecore tote bag', 'floral canvas tote bag', 'botanical shopping bag', 'bazzaro floral carry']
  },
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'stay-safe-tote',
    name: 'Stay Safe Tote',
    price: 2799,
    compareAtPrice: 5499,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'A minimalist protective sigil and thoughtful "Stay Safe" motif on cream canvas — quiet reassurance for every daily commute.',
    details: [
      '100% cotton canvas',
      '36 × 38 × 12 cm',
      'Reinforced top hem with double stitching',
      'Interior slip pocket',
      'Minimalist geometric typography',
      'Spot clean only'
    ],
    material: '100% cotton canvas',
    dimensions: '36 × 38 × 12 cm',
    sizes: ['One Size'],
    colors: ['Ecru / Protective Monochrome'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 60,
    rating: 4.7,
    reviewCount: 18,
    bestFor: ['Urban Commute', 'Travel Bag', 'Everyday Errands'],
    seoTitle: 'Stay Safe Canvas Tote Bag | Minimalist Typography Tote | BAZZARO',
    metaDescription: 'The Stay Safe Canvas Tote Bag features understated geometric typography and clean modern lines on natural ecru canvas. Lightweight and strong for daily wear.',
    keywords: ['stay safe tote bag', 'minimalist canvas tote', 'typography tote bag', 'aesthetic cotton bag', 'bazzaro canvas']
  },
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'classic-canvas-mockup-tote',
    name: 'Classic Canvas Print Tote',
    price: 2899,
    compareAtPrice: 5799,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'The definitive studio canvas tote with an artistic print treatment — a clean, dependable daily bag celebrating classic craftsmanship.',
    details: [
      '100% cotton canvas',
      '38 × 40 × 14 cm',
      'Double-thick cotton webbing handles',
      'Interior zip pocket',
      'Studio edition print detail',
      'Spot clean only'
    ],
    material: '100% cotton canvas',
    dimensions: '38 × 40 × 14 cm',
    sizes: ['One Size'],
    colors: ['Ecru / Studio Edition'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 95,
    rating: 4.8,
    reviewCount: 33,
    bestFor: ['Work & Study', 'Shopping', 'Everyday Use'],
    seoTitle: 'Classic Canvas Print Tote Bag | Studio Edition Everyday Carry | BAZZARO',
    metaDescription: 'Shop the Classic Canvas Print Tote by BAZZARO Studio. 38x40cm everyday carry silhouette in heavyweight cotton duck canvas. Built for longevity and effortless style.',
    keywords: ['classic canvas print tote', 'everyday canvas tote', 'studio edition tote bag', 'heavy cotton tote', 'bazzaro bags']
  },
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'artists-canvas-mockup-tote',
    name: "Artist's Canvas Tote",
    price: 2899,
    compareAtPrice: 5799,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: "An artist's sketchbook aesthetic on cream canvas — gallery-casual painterly marks designed for creative, intentional everyday carry.",
    details: [
      '100% cotton canvas',
      '38 × 40 × 14 cm',
      'Reinforced bottom gusset',
      'Interior brush & pencil pocket',
      'Painterly atelier texture print',
      'Spot clean only'
    ],
    material: '100% cotton canvas',
    dimensions: '38 × 40 × 14 cm',
    sizes: ['One Size'],
    colors: ['Ecru / Sketchbook Marks'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 55,
    rating: 4.9,
    reviewCount: 21,
    bestFor: ['Sketching Trips', 'Creative Offices', 'Studio Days'],
    seoTitle: "Artist's Canvas Tote Bag | Painterly Sketchbook Tote | BAZZARO",
    metaDescription: "Designed for creators and art enthusiasts: The Artist's Canvas Tote Bag features expressive painterly motifs on natural cotton canvas with practical interior pockets.",
    keywords: ['artists canvas tote bag', 'painterly tote bag', 'sketchbook tote', 'creative canvas tote', 'bazzaro studio']
  },
  {
    group: '01-bazzaro-studio-art-totes',
    slug: 'we-are-all-won-tote',
    name: 'We Are All One Tote',
    price: 2799,
    compareAtPrice: 5499,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'A calligraphic "We Are All One" statement over cream canvas — celebrating unity and shared human connection in an effortless silhouette.',
    details: [
      '100% cotton canvas',
      '36 × 38 × 12 cm',
      'Comfortable wide cotton handles',
      'Interior drop pocket',
      'Handwritten typography screen print',
      'Spot clean only'
    ],
    material: '100% cotton canvas',
    dimensions: '36 × 38 × 12 cm',
    sizes: ['One Size'],
    colors: ['Ecru / Unity Script'],
    imageTone: 'cream',
    isNew: true,
    isSale: true,
    stock: 88,
    rating: 4.9,
    reviewCount: 39,
    bestFor: ['Mindful Living', 'Daily Errands', 'Yoga & Wellness'],
    seoTitle: 'We Are All One Canvas Tote Bag | Unity Slogan Tote | BAZZARO',
    metaDescription: 'Carry a message of unity with the We Are All One Tote. Made with premium natural cotton canvas, spacious storage, and mindful hand-lettered print. Free shipping in India.',
    keywords: ['we are all one tote', 'unity slogan tote bag', 'mindful canvas tote', 'inspirational tote bag', 'bazzaro unity bag']
  },

  // ==========================================
  // Group 2: Canvas Collection (8)
  // ==========================================
  {
    group: '02-canvas-collection',
    slug: 'canvas-mini-tote',
    name: 'Canvas Mini Tote',
    price: 2299,
    compareAtPrice: 3499,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'mini',
    brandSlug: 'bazzaro-studio',
    description: 'A compact canvas tote sized for the essentials, cut from heavyweight cotton canvas with reinforced corners and clean architecture.',
    details: [
      '100% heavyweight cotton canvas',
      '22 × 26 × 10 cm',
      'Interior slip pocket',
      'Reinforced corner rivets',
      'Spot clean only'
    ],
    material: '100% heavyweight cotton canvas',
    dimensions: '22 × 26 × 10 cm',
    sizes: ['One Size'],
    colors: ['Ecru', 'Black'],
    imageTone: 'cream',
    stock: 50,
    rating: 4.7,
    reviewCount: 15,
    bestFor: ['Quick Coffee Runs', 'Evening Walks', 'Phone & Keys'],
    seoTitle: 'Canvas Mini Tote Bag | Compact Heavy Cotton Handbag | BAZZARO',
    metaDescription: 'Shop the Canvas Mini Tote at BAZZARO. Compact 22x26cm proportions crafted in heavyweight cotton canvas with reinforced corners. Available in Ecru and Black.',
    keywords: ['canvas mini tote', 'small canvas tote bag', 'mini cotton handbag', 'compact tote bag india', 'bazzaro canvas mini']
  },
  {
    group: '02-canvas-collection',
    slug: 'striped-canvas-mini-tote',
    name: 'Striped Canvas Mini Tote',
    price: 2499,
    compareAtPrice: 3999,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'mini',
    brandSlug: 'bazzaro-studio',
    description: 'Our mini canvas tote in a woven nautical stripe, finished with reinforced corners and natural cotton webbing handles.',
    details: [
      '100% heavyweight cotton canvas',
      '22 × 26 × 10 cm',
      'Interior slip pocket',
      'Woven yarn-dyed stripe pattern',
      'Spot clean only'
    ],
    material: '100% heavyweight cotton canvas',
    dimensions: '22 × 26 × 10 cm',
    sizes: ['One Size'],
    colors: ['Ecru', 'Navy'],
    imageTone: 'black',
    isNew: true,
    stock: 40,
    rating: 4.8,
    reviewCount: 11,
    bestFor: ['Resort Wear', 'Brunch Dates', 'Weekend Stroll'],
    seoTitle: 'Striped Canvas Mini Tote Bag | Woven Stripe Handbag | BAZZARO',
    metaDescription: 'Nautical sophistication in miniature: The Striped Canvas Mini Tote features yarn-dyed stripes, cotton webbing straps, and reinforced base. Shop at BAZZARO.',
    keywords: ['striped canvas mini tote', 'nautical striped tote bag', 'mini striped tote', 'woven canvas bag', 'bazzaro mini tote']
  },
  {
    group: '02-canvas-collection',
    slug: 'classic-canvas-tote',
    name: 'Classic Canvas Tote',
    price: 3299,
    compareAtPrice: 4999,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: "Our do-it-all canvas tote — roomy enough for a full day's essentials, structured enough to hold its shape standing empty.",
    details: [
      '100% heavyweight cotton canvas',
      '38 × 40 × 14 cm',
      'Interior zip and slip pockets',
      'Wide flat base for freestanding stability',
      'Spot clean only'
    ],
    material: '100% heavyweight cotton canvas',
    dimensions: '38 × 40 × 14 cm',
    sizes: ['One Size'],
    colors: ['Ecru', 'Stone', 'Black'],
    imageTone: 'cream',
    stock: 120,
    rating: 4.9,
    reviewCount: 68,
    bestFor: ['Everyday Commute', 'Grocery Run', 'Work & Weekend'],
    seoTitle: 'Classic Canvas Tote Bag | Heavyweight Cotton Everyday Tote | BAZZARO',
    metaDescription: 'The iconic Classic Canvas Tote by BAZZARO. 38x40cm volume in durable heavyweight cotton canvas with interior pockets. Order in Ecru, Stone, or Black.',
    keywords: ['classic canvas tote', 'heavyweight canvas tote bag', 'everyday cotton tote', 'structured canvas bag', 'bazzaro classic tote']
  },
  {
    group: '02-canvas-collection',
    slug: 'heavyweight-canvas-tote',
    name: 'Heavyweight Canvas Tote',
    price: 3499,
    compareAtPrice: 5299,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'everyday',
    brandSlug: 'bazzaro-studio',
    description: 'A denser 16oz cotton canvas for a tote that softens and builds patina with wear, featuring a wider base for steadfast stability.',
    details: [
      '100% 16oz cotton canvas',
      '40 × 42 × 15 cm',
      'Interior zip and slip pockets',
      'Double-needle lockstitch construction',
      'Spot clean only'
    ],
    material: '100% 16oz cotton canvas',
    dimensions: '40 × 42 × 15 cm',
    sizes: ['One Size'],
    colors: ['Stone', 'Rust'],
    imageTone: 'black',
    stock: 75,
    rating: 4.9,
    reviewCount: 37,
    bestFor: ['Heavy Loads', 'Market Day', 'Commuter Daily'],
    seoTitle: 'Heavyweight 16oz Canvas Tote Bag | Rugged Cotton Tote | BAZZARO',
    metaDescription: 'Engineered for resilience: The 16oz Heavyweight Canvas Tote holds up to daily rigour with reinforced seams and deep base. Available in Stone and Rust.',
    keywords: ['16oz canvas tote', 'heavyweight canvas bag', 'rugged cotton tote bag', 'durable everyday tote', 'bazzaro heavyweight']
  },
  {
    group: '02-canvas-collection',
    slug: 'canvas-laptop-tote',
    name: 'Canvas Laptop Tote',
    price: 3999,
    compareAtPrice: 5999,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'work-laptop',
    brandSlug: 'bazzaro-studio',
    description: 'A structured canvas tote with a padded 15" laptop sleeve, built for the commute without looking like an ordinary laptop bag.',
    details: [
      '100% heavyweight cotton canvas',
      'Fits up to 15" laptop',
      'Padded sleeve and interior organiser pocket',
      'Luggage pass-through strap',
      'Spot clean only'
    ],
    material: '100% heavyweight cotton canvas',
    dimensions: '39 × 32 × 14 cm',
    sizes: ['One Size'],
    colors: ['Black', 'Navy'],
    imageTone: 'cream',
    stock: 65,
    rating: 4.9,
    reviewCount: 44,
    bestFor: ['Office Commute', 'Remote Work', '15" Laptop Carrying'],
    seoTitle: 'Canvas Laptop Tote Bag 15" | Padded Tech Work Tote | BAZZARO',
    metaDescription: 'Keep your technology secure with the Canvas Laptop Tote. Includes padded 15" device sleeve, file dividers, and heavy-duty canvas shell. Buy at BAZZARO.',
    keywords: ['canvas laptop tote', '15 inch laptop tote bag', 'work canvas tote', 'padded laptop bag', 'bazzaro work tote']
  },
  {
    group: '02-canvas-collection',
    slug: 'structured-canvas-work-tote',
    name: 'Structured Canvas Work Tote',
    price: 4299,
    compareAtPrice: 6499,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'work-laptop',
    brandSlug: 'bazzaro-studio',
    description: 'A stiffened base and leather-trimmed handles give this canvas work tote a clean, architectural silhouette suitable for the boardroom.',
    details: [
      '100% heavyweight cotton canvas with stiffened base',
      'Fits up to 15" laptop',
      'Full-grain leather-trimmed handles',
      'Metal protective feet on base',
      'Spot clean only'
    ],
    material: 'Heavyweight cotton canvas with leather trim',
    dimensions: '40 × 33 × 14 cm',
    sizes: ['One Size'],
    colors: ['Black', 'Stone'],
    imageTone: 'black',
    isNew: true,
    stock: 55,
    rating: 5.0,
    reviewCount: 31,
    bestFor: ['Professional Office', 'Client Meetings', 'Daily Commute'],
    seoTitle: 'Structured Canvas Work Tote | Leather Trimmed Office Tote | BAZZARO',
    metaDescription: 'Meet the Structured Canvas Work Tote. Combining heavy cotton duck canvas with full-grain leather trim and protective base feet. Shop online at BAZZARO.',
    keywords: ['structured canvas work tote', 'professional canvas tote bag', 'leather trim canvas tote', 'laptop work bag', 'bazzaro work tote']
  },
  {
    group: '02-canvas-collection',
    slug: 'canvas-weekender-tote',
    name: 'Canvas Weekender Tote',
    price: 4999,
    compareAtPrice: 7499,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'weekender',
    brandSlug: 'bazzaro-studio',
    description: 'An oversized canvas tote built for a night or two away, featuring a secure zip top and a detachable, adjustable shoulder strap.',
    details: [
      '100% heavyweight cotton canvas',
      '50 × 38 × 22 cm',
      'Zip top closure and detachable shoulder strap',
      'Interior water-resistant shoe pocket',
      'Spot clean only'
    ],
    material: '100% heavyweight cotton canvas',
    dimensions: '50 × 38 × 22 cm',
    sizes: ['One Size'],
    colors: ['Ecru', 'Black'],
    imageTone: 'cream',
    stock: 45,
    rating: 4.8,
    reviewCount: 27,
    bestFor: ['Weekend Trips', 'Cabin Luggage', 'Road Trips'],
    seoTitle: 'Canvas Weekender Tote Bag | Overnight Travel Duffle Tote | BAZZARO',
    metaDescription: 'Pack for weekend escapes with the Canvas Weekender Tote. 50x38x22cm capacity with top zip closure, shoe pocket, and detachable shoulder strap. Order from BAZZARO.',
    keywords: ['canvas weekender tote', 'overnight canvas bag', 'weekend duffle tote', 'travel canvas tote bag', 'bazzaro weekender']
  },
  {
    group: '02-canvas-collection',
    slug: 'oversized-canvas-weekender',
    name: 'Oversized Canvas Weekender',
    price: 5499,
    compareAtPrice: 7999,
    currency: 'INR',
    categorySlug: 'canvas',
    subCategorySlug: 'weekender',
    brandSlug: 'bazzaro-studio',
    description: 'Our largest canvas tote, engineered with an extra-wide gusseted base and interior compression straps for 3-day journeys.',
    details: [
      '100% heavyweight cotton canvas',
      '55 × 40 × 24 cm',
      'Interior compression straps to stabilize cargo',
      'Heavy-duty brass two-way zipper',
      'Spot clean only'
    ],
    material: '100% heavyweight cotton canvas',
    dimensions: '55 × 40 × 24 cm',
    sizes: ['One Size'],
    colors: ['Stone', 'Navy'],
    imageTone: 'black',
    isSale: true,
    stock: 35,
    rating: 4.9,
    reviewCount: 19,
    bestFor: ['3-Day Trips', 'Road Trips', 'Bulky Gear'],
    seoTitle: 'Oversized Canvas Weekender Bag | Large 55cm Travel Tote | BAZZARO',
    metaDescription: 'Maximum storage meets timeless aesthetic: The Oversized Canvas Weekender Tote features interior compression straps and 55cm capacity. Shop at BAZZARO.',
    keywords: ['oversized canvas weekender', 'large travel tote bag', '55cm canvas duffle', 'extended trip tote', 'bazzaro oversized tote']
  },

  // ==========================================
  // Group 3: Leather Collection (8)
  // ==========================================
  {
    group: '03-leather-collection',
    slug: 'leather-mini-tote',
    name: 'Leather Mini Tote',
    price: 6499,
    compareAtPrice: 9999,
    currency: 'INR',
    categorySlug: 'leather',
    subCategorySlug: 'mini',
    brandSlug: 'north-atelier',
    description: 'A compact tote in supple full-grain Italian leather, sized for the essentials and finished with solid antique brass hardware.',
    details: [
      'Full-grain Italian calfskin leather',
      '23 × 25 × 11 cm',
      'Solid brass hardware and magnetic closure',
      'Raw suede interior with slip pocket',
      'Condition periodically with leather balm'
    ],
    material: 'Full-grain Italian leather',
    dimensions: '23 × 25 × 11 cm',
    sizes: ['One Size'],
    colors: ['Black', 'Camel'],
    imageTone: 'cream',
    stock: 35,
    rating: 4.9,
    reviewCount: 34,
    bestFor: ['Evenings Out', 'Fine Dining', 'City Walk'],
    seoTitle: 'Leather Mini Tote Bag | Italian Full-Grain Calfskin | BAZZARO',
    metaDescription: 'Elevate your daily carry with the Leather Mini Tote by North Atelier. Handcrafted from full-grain calfskin with antique brass hardware. Buy luxury bags at BAZZARO.',
    keywords: ['leather mini tote', 'small leather handbag', 'italian calfskin tote', 'luxury leather mini bag', 'north atelier leather']
  },
  {
    group: '03-leather-collection',
    slug: 'pebbled-leather-mini-tote',
    name: 'Pebbled Leather Mini Tote',
    price: 6999,
    compareAtPrice: 10499,
    currency: 'INR',
    categorySlug: 'leather',
    subCategorySlug: 'mini',
    brandSlug: 'north-atelier',
    description: 'A textured pebbled-grain leather mini tote — the rich grain hides everyday scuffs and scratches better than smooth leather.',
    details: [
      'Pebbled full-grain leather',
      '23 × 25 × 11 cm',
      'Scratch-resistant pebbled grain finish',
      'Brass hardware with magnetic snap closure',
      'Condition periodically'
    ],
    material: 'Pebbled full-grain leather',
    dimensions: '23 × 25 × 11 cm',
    sizes: ['One Size'],
    colors: ['Stone', 'Black'],
    imageTone: 'black',
    isNew: true,
    stock: 28,
    rating: 5.0,
    reviewCount: 26,
    bestFor: ['Everyday Luxury', 'Active City Life', 'Compact Travel'],
    seoTitle: 'Pebbled Leather Mini Tote | Textured Scratch-Resistant Bag | BAZZARO',
    metaDescription: 'Durable luxury: The Pebbled Leather Mini Tote resists daily scuffs while maintaining refined elegance. Features full-grain pebbled leather and brass hardware.',
    keywords: ['pebbled leather mini tote', 'textured leather handbag', 'scratch resistant leather bag', 'small pebbled tote', 'bazzaro leather']
  },
  {
    group: '03-leather-collection',
    slug: 'classic-leather-tote',
    name: 'Classic Leather Tote',
    price: 9499,
    compareAtPrice: 14999,
    currency: 'INR',
    categorySlug: 'leather',
    subCategorySlug: 'everyday',
    brandSlug: 'north-atelier',
    description: 'Our signature leather tote — a soft, unstructured drape in full-grain leather that molds to your shoulder and improves with age.',
    details: [
      'Full-grain vegetable-tanned leather',
      '38 × 32 × 13 cm',
      'Interior zip compartment and dual slip pockets',
      'Reinforced rolled leather shoulder straps',
      'Condition periodically'
    ],
    material: 'Full-grain vegetable-tanned leather',
    dimensions: '38 × 32 × 13 cm',
    sizes: ['One Size'],
    colors: ['Black', 'Camel', 'Stone'],
    imageTone: 'cream',
    stock: 45,
    rating: 5.0,
    reviewCount: 82,
    bestFor: ['All-Day Carry', 'Executive Daily', 'Signature Luxury'],
    seoTitle: 'Classic Leather Tote Bag | Full-Grain Italian Leather | BAZZARO',
    metaDescription: 'The pinnacle of leather craftsmanship: The Classic Leather Tote by North Atelier. Full-grain vegetable-tanned leather that develops a rich personal patina. Shop at BAZZARO.',
    keywords: ['classic leather tote bag', 'full grain leather tote', 'vegetable tanned leather bag', 'luxury everyday leather tote', 'bazzaro signature tote']
  },
  {
    group: '03-leather-collection',
    slug: 'soft-leather-tote',
    name: 'Soft Leather Tote',
    price: 9999,
    compareAtPrice: 15499,
    currency: 'INR',
    categorySlug: 'leather',
    subCategorySlug: 'everyday',
    brandSlug: 'north-atelier',
    description: 'An unlined, unstructured leather tote that slouches naturally, providing buttery softness and effortless slouchy drape.',
    details: [
      'Full-grain supple leather, unlined',
      '39 × 33 × 12 cm',
      'Interior floating slip pocket',
      'Continuous cut leather handles',
      'Condition periodically'
    ],
    material: 'Full-grain unlined leather',
    dimensions: '39 × 33 × 12 cm',
    sizes: ['One Size'],
    colors: ['Camel', 'Rust'],
    imageTone: 'black',
    stock: 30,
    rating: 4.8,
    reviewCount: 29,
    bestFor: ['Slouchy Aesthetics', 'Effortless Chic', 'Casual Luxury'],
    seoTitle: 'Soft Leather Slouch Tote | Unlined Full-Grain Shoulder Bag | BAZZARO',
    metaDescription: 'Experience buttery softness with the Soft Leather Tote. Cut from unlined full-grain hide that slouches effortlessly to your body shape. Available in Camel and Rust.',
    keywords: ['soft leather tote', 'slouchy leather bag', 'unlined leather tote bag', 'casual leather shoulder bag', 'bazzaro leather']
  },
  {
    group: '03-leather-collection',
    slug: 'leather-laptop-tote',
    name: 'Leather Laptop Tote',
    price: 11499,
    compareAtPrice: 16999,
    currency: 'INR',
    categorySlug: 'leather',
    subCategorySlug: 'work-laptop',
    brandSlug: 'north-atelier',
    description: 'A structured leather work tote with a microfibre-padded 15" laptop sleeve — polished for corporate suites, soft enough for travel.',
    details: [
      'Full-grain leather shell with microfiber lining',
      'Fits up to 15" laptop securely',
      'Padded sleeve, document divider, interior organizer',
      'Metal base feet to prevent surface wear',
      'Condition periodically'
    ],
    material: 'Full-grain leather with microfiber lining',
    dimensions: '40 × 33 × 14 cm',
    sizes: ['One Size'],
    colors: ['Black', 'Stone'],
    imageTone: 'cream',
    stock: 40,
    rating: 4.9,
    reviewCount: 51,
    bestFor: ['Corporate Executives', '15" Laptop Protection', 'Boardroom Commute'],
    seoTitle: 'Leather Laptop Tote Bag 15" | Full-Grain Executive Tote | BAZZARO',
    metaDescription: 'Command the boardroom with the Leather Laptop Tote. Features padded 15" laptop compartment, organizer pockets, and protective base studs. Buy online at BAZZARO.',
    keywords: ['leather laptop tote bag', '15 inch leather work bag', 'executive leather tote', 'womens luxury laptop bag', 'north atelier laptop tote']
  },
  {
    group: '03-leather-collection',
    slug: 'structured-leather-work-tote',
    name: 'Structured Leather Work Tote',
    price: 12499,
    compareAtPrice: 18499,
    currency: 'INR',
    categorySlug: 'leather',
    subCategorySlug: 'work-laptop',
    brandSlug: 'north-atelier',
    description: 'A reinforced leather work tote with a stiffened base and top handles secured with traditional saddle stitching.',
    details: [
      'Full-grain leather with internal reinforcement',
      'Fits up to 15" laptop and A4 files',
      'Hand-finished saddle-stitched handles',
      'Protective metal feet and center zip divider',
      'Condition periodically'
    ],
    material: 'Full-grain structured leather',
    dimensions: '41 × 34 × 15 cm',
    sizes: ['One Size'],
    colors: ['Black', 'Camel'],
    imageTone: 'black',
    isNew: true,
    stock: 25,
    rating: 5.0,
    reviewCount: 38,
    bestFor: ['Legal & Finance', 'Client Presentations', 'Structured Elegance'],
    seoTitle: 'Structured Leather Work Tote | Saddle-Stitched Executive Carry | BAZZARO',
    metaDescription: 'The pinnacle of professional elegance: The Structured Leather Work Tote features saddle-stitched handles, A4 file compartments, and rigid base. Order at BAZZARO.',
    keywords: ['structured leather work tote', 'saddle stitched leather tote', 'luxury work bag for women', 'professional leather tote', 'bazzaro north atelier']
  },
  {
    group: '03-leather-collection',
    slug: 'leather-weekender-tote',
    name: 'Leather Weekender Tote',
    price: 14499,
    compareAtPrice: 20999,
    currency: 'INR',
    categorySlug: 'leather',
    subCategorySlug: 'weekender',
    brandSlug: 'north-atelier',
    description: 'An expansive full-grain leather duffle-tote for weekend escapes, equipped with a two-way zip and detachable padded shoulder strap.',
    details: [
      'Full-grain calfskin leather',
      '52 × 38 × 22 cm',
      'Top zip closure and detachable leather shoulder strap',
      'Interior zip pocket and passport sleeve',
      'Condition periodically'
    ],
    material: 'Full-grain calfskin leather',
    dimensions: '52 × 38 × 22 cm',
    sizes: ['One Size'],
    colors: ['Black', 'Stone'],
    imageTone: 'cream',
    stock: 20,
    rating: 4.9,
    reviewCount: 24,
    bestFor: ['Luxury Weekend Trip', 'First-Class Carry-on', 'Luxury Travel'],
    seoTitle: 'Leather Weekender Tote Bag | Full-Grain Travel Duffle | BAZZARO',
    metaDescription: 'Travel in luxury with the Leather Weekender Tote by North Atelier. 52x38x22cm volume in full-grain calfskin with detachable shoulder strap. Shop at BAZZARO.',
    keywords: ['leather weekender tote', 'luxury leather travel bag', 'full grain leather duffle', 'weekend leather holdall', 'bazzaro travel']
  },
  {
    group: '03-leather-collection',
    slug: 'oversized-leather-weekender',
    name: 'Oversized Leather Weekender',
    price: 14999,
    compareAtPrice: 22499,
    currency: 'INR',
    categorySlug: 'leather',
    subCategorySlug: 'weekender',
    brandSlug: 'north-atelier',
    description: 'Our most commanding leather bag: an expansive silhouette with wide gussets and interior leather compression straps for extended journeys.',
    details: [
      'Full-grain calfskin leather',
      '56 × 40 × 24 cm',
      'Internal leather compression straps',
      'Reinforced base with 6 brass studs',
      'Condition periodically'
    ],
    material: 'Full-grain calfskin leather',
    dimensions: '56 × 40 × 24 cm',
    sizes: ['One Size'],
    colors: ['Camel', 'Black'],
    imageTone: 'black',
    isSale: true,
    stock: 15,
    rating: 5.0,
    reviewCount: 17,
    bestFor: ['Extended Travels', 'Luxury Road Trips', 'Heirloom Travel Carry'],
    seoTitle: 'Oversized Leather Weekender 56cm | Heirloom Travel Holdall | BAZZARO',
    metaDescription: 'The ultimate travel statement: The Oversized Leather Weekender Tote boasts 56cm capacity, internal compression straps, and 6 brass base feet. Order at BAZZARO.',
    keywords: ['oversized leather weekender', 'large leather travel tote', '56cm leather holdall', 'luxury heirloom luggage', 'bazzaro leather weekender']
  },

  // ==========================================
  // Group 4: Jute & Eco Collection (8)
  // ==========================================
  {
    group: '04-jute-eco-collection',
    slug: 'jute-mini-tote',
    name: 'Jute Mini Tote',
    price: 1999,
    compareAtPrice: 2999,
    currency: 'INR',
    categorySlug: 'jute-eco',
    subCategorySlug: 'mini',
    brandSlug: 'terra-weave',
    description: 'A compact tote hand-woven from natural golden jute fibre, cotton-lined and sized for essential daily carry.',
    details: [
      '100% natural golden jute fibre',
      '22 × 25 × 10 cm',
      'Hand-woven weave with organic cotton lining',
      'Cotton webbing handles',
      'Spot clean only'
    ],
    material: '100% natural jute with cotton lining',
    dimensions: '22 × 25 × 10 cm',
    sizes: ['One Size'],
    colors: ['Natural'],
    imageTone: 'cream',
    stock: 60,
    rating: 4.7,
    reviewCount: 19,
    bestFor: ['Sunny Days', 'Casual Outing', 'Eco-Conscious Carry'],
    seoTitle: 'Jute Mini Tote Bag | Handwoven Natural Fibre Bag | BAZZARO',
    metaDescription: 'Discover the Jute Mini Tote by Terra & Weave. Hand-woven natural golden jute with organic cotton lining. Sustainable, biodegradable, and chic. Buy at BAZZARO.',
    keywords: ['jute mini tote bag', 'handwoven jute handbag', 'eco friendly mini tote', 'natural fibre bag india', 'terra and weave jute']
  },
  {
    group: '04-jute-eco-collection',
    slug: 'woven-jute-mini-tote',
    name: 'Woven Jute Mini Tote',
    price: 2099,
    compareAtPrice: 3199,
    currency: 'INR',
    categorySlug: 'jute-eco',
    subCategorySlug: 'mini',
    brandSlug: 'terra-weave',
    description: 'A tighter artisanal jute weave for a refined silhouette, fully hand-woven in small batches by Bengal craft cooperatives.',
    details: [
      '100% natural golden jute fibre',
      '22 × 25 × 10 cm',
      'Tight artisanal plain weave',
      'Interior phone pocket and cotton lining',
      'Spot clean only'
    ],
    material: '100% natural tight-weave jute',
    dimensions: '22 × 25 × 10 cm',
    sizes: ['One Size'],
    colors: ['Natural', 'Stone'],
    imageTone: 'black',
    isNew: true,
    stock: 45,
    rating: 4.8,
    reviewCount: 14,
    bestFor: ['Bohemian Style', 'Summer Gatherings', 'Beach Walk'],
    seoTitle: 'Woven Jute Mini Tote | Artisanal Bengal Craft Tote | BAZZARO',
    metaDescription: 'Handcrafted in small batches: The Woven Jute Mini Tote offers a tighter refined weave and cotton lining. Ethical, beautiful, and sustainable. Shop at BAZZARO.',
    keywords: ['woven jute mini tote', 'artisanal jute handbag', 'small eco friendly tote bag', 'sustainable jute bag', 'bazzaro eco tote']
  },
  {
    group: '04-jute-eco-collection',
    slug: 'classic-jute-tote',
    name: 'Classic Jute Tote',
    price: 2799,
    compareAtPrice: 4199,
    currency: 'INR',
    categorySlug: 'jute-eco',
    subCategorySlug: 'everyday',
    brandSlug: 'terra-weave',
    description: 'Our everyday jute tote — spacious, lightweight, and breathable, with reinforced webbing handles for effortless daily hauling.',
    details: [
      '100% natural jute',
      '36 × 38 × 13 cm',
      'Hand-woven body with full cotton lining',
      'Interior zip pocket for phone and keys',
      'Spot clean only'
    ],
    material: '100% natural jute with cotton lining',
    dimensions: '36 × 38 × 13 cm',
    sizes: ['One Size'],
    colors: ['Natural', 'Ecru'],
    imageTone: 'cream',
    stock: 90,
    rating: 4.9,
    reviewCount: 52,
    bestFor: ['Farmers Market', 'Beach Trips', 'Everyday Groceries'],
    seoTitle: 'Classic Jute Tote Bag | Handcrafted Eco Everyday Bag | BAZZARO',
    metaDescription: 'Embrace sustainable living with the Classic Jute Tote Bag. 36x38x13cm volume in durable natural golden jute with cotton lining. Free shipping across India.',
    keywords: ['classic jute tote bag', 'natural jute shopping bag', 'eco friendly everyday tote', 'handwoven jute carryall', 'bazzaro jute tote']
  },
  {
    group: '04-jute-eco-collection',
    slug: 'recycled-cotton-tote',
    name: 'Recycled Cotton Tote',
    price: 2499,
    compareAtPrice: 3799,
    currency: 'INR',
    categorySlug: 'jute-eco',
    subCategorySlug: 'everyday',
    brandSlug: 'terra-weave',
    description: 'Woven from 100% recycled pre-consumer cotton fibre, diverting textile waste without sacrificing softness or tensile durability.',
    details: [
      '100% post-industrial recycled cotton',
      '37 × 39 × 13 cm',
      'Interior slip pocket',
      'Soft zero-dye finish',
      'Machine wash cold on gentle cycle'
    ],
    material: '100% recycled cotton',
    dimensions: '37 × 39 × 13 cm',
    sizes: ['One Size'],
    colors: ['Ecru', 'Stone'],
    imageTone: 'black',
    stock: 80,
    rating: 4.8,
    reviewCount: 36,
    bestFor: ['Zero-Waste Living', 'Grocery Shopping', 'Daily Essentials'],
    seoTitle: 'Recycled Cotton Tote Bag | 100% Upcycled Cotton Carry | BAZZARO',
    metaDescription: 'Zero waste, maximum utility: The Recycled Cotton Tote is woven from 100% upcycled cotton yarn. Machine washable and incredibly durable. Buy at BAZZARO.',
    keywords: ['recycled cotton tote bag', 'upcycled cotton bag', 'sustainable grocery tote', 'zero waste shopping bag', 'bazzaro eco tote']
  },
  {
    group: '04-jute-eco-collection',
    slug: 'jute-laptop-tote',
    name: 'Jute Laptop Tote',
    price: 3499,
    compareAtPrice: 5199,
    currency: 'INR',
    categorySlug: 'jute-eco',
    subCategorySlug: 'work-laptop',
    brandSlug: 'terra-weave',
    description: 'A structured natural jute tote with a padded recycled-polyester 15" laptop sleeve — lower-impact commuting made elegant.',
    details: [
      '100% natural jute shell with rPET padded lining',
      'Fits up to 15" laptop',
      'Padded sleeve and organizer pockets',
      'Reinforced vegan leather handles',
      'Spot clean only'
    ],
    material: 'Natural jute with recycled polyester lining',
    dimensions: '38 × 34 × 13 cm',
    sizes: ['One Size'],
    colors: ['Natural'],
    imageTone: 'cream',
    stock: 50,
    rating: 4.8,
    reviewCount: 27,
    bestFor: ['Eco-Conscious Commute', 'University Campus', '15" Laptop Carry'],
    seoTitle: 'Jute Laptop Tote Bag 15" | Eco-Friendly Work Tote | BAZZARO',
    metaDescription: 'Work green with the Jute Laptop Tote. Features padded 15" device protection, rPET recycled lining, and sturdy golden jute exterior. Order from BAZZARO.',
    keywords: ['jute laptop tote', 'eco friendly laptop bag', 'natural jute work tote', 'sustainable 15 inch bag', 'bazzaro terra and weave']
  },
  {
    group: '04-jute-eco-collection',
    slug: 'eco-canvas-work-tote',
    name: 'Eco Canvas Work Tote',
    price: 3799,
    compareAtPrice: 5699,
    currency: 'INR',
    categorySlug: 'jute-eco',
    subCategorySlug: 'work-laptop',
    brandSlug: 'terra-weave',
    description: 'Certified GOTS organic cotton canvas with a padded laptop compartment, dyed using closed-loop low-water pigment processes.',
    details: [
      '100% GOTS-certified organic cotton canvas',
      'Fits up to 15" laptop',
      'Padded sleeve and multi-slot organizer',
      'Low-water closed-loop dye process',
      'Machine wash cold'
    ],
    material: '100% GOTS organic cotton canvas',
    dimensions: '39 × 34 × 14 cm',
    sizes: ['One Size'],
    colors: ['Ecru', 'Stone'],
    imageTone: 'black',
    isNew: true,
    stock: 45,
    rating: 4.9,
    reviewCount: 32,
    bestFor: ['Sustainable Office', 'Eco Professionals', 'Everyday Tech'],
    seoTitle: 'Eco Canvas Work Tote Bag | Organic Cotton 15" Laptop Tote | BAZZARO',
    metaDescription: 'GOTS certified organic cotton meets executive work carry. The Eco Canvas Work Tote holds a 15" laptop with low-water dye manufacturing. Buy at BAZZARO.',
    keywords: ['eco canvas work tote', 'organic cotton laptop tote', 'gots certified canvas bag', 'sustainable work bag', 'bazzaro eco tote']
  },
  {
    group: '04-jute-eco-collection',
    slug: 'jute-weekender-tote',
    name: 'Jute Weekender Tote',
    price: 4299,
    compareAtPrice: 6499,
    currency: 'INR',
    categorySlug: 'jute-eco',
    subCategorySlug: 'weekender',
    brandSlug: 'terra-weave',
    description: 'An oversized natural jute tote for weekend journeys, cotton-lined with a heavy brass zip top to keep belongings secure.',
    details: [
      '100% natural golden jute with heavy cotton lining',
      '50 × 38 × 20 cm',
      'Full-width brass zip top closure',
      'Double webbing shoulder handles',
      'Spot clean only'
    ],
    material: '100% natural jute with cotton lining',
    dimensions: '50 × 38 × 20 cm',
    sizes: ['One Size'],
    colors: ['Natural'],
    imageTone: 'cream',
    stock: 35,
    rating: 4.8,
    reviewCount: 22,
    bestFor: ['Beach Weekends', 'Summer Vacation', 'Eco Travel'],
    seoTitle: 'Jute Weekender Tote Bag | Large Natural Travel Tote | BAZZARO',
    metaDescription: 'Head out for weekend adventures with the Jute Weekender Tote. 50x38x20cm volume with secure zip top and full cotton lining. Sustainable travel at BAZZARO.',
    keywords: ['jute weekender tote', 'large jute travel bag', 'natural fibre weekender', 'beach travel tote bag', 'bazzaro eco weekender']
  },
  {
    group: '04-jute-eco-collection',
    slug: 'recycled-canvas-weekender',
    name: 'Recycled Canvas Weekender',
    price: 4499,
    compareAtPrice: 6799,
    currency: 'INR',
    categorySlug: 'jute-eco',
    subCategorySlug: 'weekender',
    brandSlug: 'terra-weave',
    description: 'Our premier low-impact travel bag, woven from heavy recycled cotton canvas with interior compression straps and external passport pocket.',
    details: [
      '100% recycled cotton canvas',
      '52 × 40 × 22 cm',
      'Interior compression straps to organize clothing',
      'Detachable padded shoulder strap',
      'Machine wash cold on gentle'
    ],
    material: '100% recycled cotton canvas',
    dimensions: '52 × 40 × 22 cm',
    sizes: ['One Size'],
    colors: ['Stone', 'Ecru'],
    imageTone: 'black',
    isSale: true,
    stock: 25,
    rating: 4.9,
    reviewCount: 19,
    bestFor: ['Eco-Travel', 'Train Journeys', 'Weekend Getaway'],
    seoTitle: 'Recycled Canvas Weekender Bag | Upcycled Cotton Travel Tote | BAZZARO',
    metaDescription: 'Travel responsibly: The Recycled Canvas Weekender is crafted from 100% upcycled cotton with internal compression straps and 52cm capacity. Shop at BAZZARO.',
    keywords: ['recycled canvas weekender', 'upcycled travel duffle bag', 'sustainable overnight bag', 'eco friendly luggage tote', 'bazzaro travel']
  },

  // ==========================================
  // Group 5: Nylon & Technical Collection (8)
  // ==========================================
  {
    group: '05-nylon-technical-collection',
    slug: 'technical-mini-tote',
    name: 'Technical Mini Tote',
    price: 2499,
    compareAtPrice: 3799,
    currency: 'INR',
    categorySlug: 'nylon-technical',
    subCategorySlug: 'mini',
    brandSlug: 'voyage-technical',
    description: 'A compact, water-resistant tote in high-density ripstop nylon, sized for the essentials and built to shrug off sudden downpours.',
    details: [
      'Water-resistant 420D ripstop nylon',
      '23 × 26 × 10 cm',
      'Water-repellent DWR coating',
      'Interior water-resistant zip pocket',
      'Wipe clean with damp cloth'
    ],
    material: '420D water-resistant ripstop nylon',
    dimensions: '23 × 26 × 10 cm',
    sizes: ['One Size'],
    colors: ['Black', 'Navy'],
    imageTone: 'cream',
    stock: 55,
    rating: 4.8,
    reviewCount: 23,
    bestFor: ['Rainy Commute', 'Active City Transit', 'Festival Essentials'],
    seoTitle: 'Technical Mini Tote Bag | Water-Resistant Ripstop Nylon | BAZZARO',
    metaDescription: 'Shrug off bad weather with the Technical Mini Tote. 420D ripstop nylon with DWR waterproof coating and interior zip pocket. Buy technical bags at BAZZARO.',
    keywords: ['technical mini tote', 'water resistant nylon mini tote', 'ripstop nylon handbag', 'weatherproof small bag', 'voyage technical tote']
  },
  {
    group: '05-nylon-technical-collection',
    slug: 'ripstop-nylon-mini-tote',
    name: 'Ripstop Nylon Mini Tote',
    price: 2599,
    compareAtPrice: 3999,
    currency: 'INR',
    categorySlug: 'nylon-technical',
    subCategorySlug: 'mini',
    brandSlug: 'voyage-technical',
    description: 'A diamond-grid tear-resistant ripstop weave and heat-taped seams make this mini tote tougher than its featherweight suggests.',
    details: [
      'Diamond-grid ripstop nylon with taped seams',
      '23 × 26 × 10 cm',
      'YKK AquaGuard weather-resistant zipper',
      'Reflective paracord pullers',
      'Wipe clean'
    ],
    material: 'Diamond-grid ripstop nylon with taped seams',
    dimensions: '23 × 26 × 10 cm',
    sizes: ['One Size'],
    colors: ['Black', 'Olive'],
    imageTone: 'black',
    isNew: true,
    stock: 45,
    rating: 4.9,
    reviewCount: 20,
    bestFor: ['Cycling Commute', 'Urban Exploration', 'Outdoor Festivals'],
    seoTitle: 'Ripstop Nylon Mini Tote Bag | Taped-Seam Weatherproof Bag | BAZZARO',
    metaDescription: 'Ultra-tough and ultra-light: The Ripstop Nylon Mini Tote features heat-taped seams, diamond-grid weave, and YKK AquaGuard zippers. Shop online at BAZZARO.',
    keywords: ['ripstop nylon mini tote', 'waterproof mini tote bag', 'taped seam nylon bag', 'technical lightweight handbag', 'bazzaro technical tote']
  },
  {
    group: '05-nylon-technical-collection',
    slug: 'technical-everyday-tote',
    name: 'Technical Everyday Tote',
    price: 3499,
    compareAtPrice: 5299,
    currency: 'INR',
    categorySlug: 'nylon-technical',
    subCategorySlug: 'everyday',
    brandSlug: 'voyage-technical',
    description: 'A packable everyday tote in water-resistant nylon, folding flat into its own interior pocket when not in use for maximum travel versatility.',
    details: [
      'High-tenacity water-resistant nylon',
      '38 × 40 × 14 cm',
      'Packs entirely into self-contained interior pocket',
      'Ergonomic tubular webbing shoulder handles',
      'Wipe clean'
    ],
    material: 'High-tenacity water-resistant nylon',
    dimensions: '38 × 40 × 14 cm',
    sizes: ['One Size'],
    colors: ['Black', 'Navy', 'Olive'],
    imageTone: 'cream',
    stock: 85,
    rating: 4.9,
    reviewCount: 56,
    bestFor: ['Packable Travel', 'Everyday Commuter', 'All-Weather Daily'],
    seoTitle: 'Technical Everyday Tote Bag | Packable Weather-Resistant Bag | BAZZARO',
    metaDescription: 'Versatile carry that adapts: The Technical Everyday Tote folds compactly into its own pouch. Water-resistant nylon construction for daily life and travel. Buy at BAZZARO.',
    keywords: ['technical everyday tote', 'packable nylon tote bag', 'water resistant everyday tote', 'foldable travel tote', 'voyage technical bazzaro']
  },
  {
    group: '05-nylon-technical-collection',
    slug: 'water-resistant-nylon-tote',
    name: 'Water-Resistant Nylon Tote',
    price: 3799,
    compareAtPrice: 5699,
    currency: 'INR',
    categorySlug: 'nylon-technical',
    subCategorySlug: 'everyday',
    brandSlug: 'voyage-technical',
    description: 'A fully seam-taped nylon tote for monsoon conditions, featuring a roll-top buckle closure to seal rain out completely.',
    details: [
      'Fully taped waterproof nylon with TPU back coating',
      '39 × 41 × 14 cm',
      'Roll-top buckle closure for submersible-grade splash proofing',
      'External quick-access water-resistant zip pocket',
      'Wipe clean'
    ],
    material: 'Seam-taped waterproof nylon with TPU backing',
    dimensions: '39 × 41 × 14 cm',
    sizes: ['One Size'],
    colors: ['Black', 'Olive'],
    imageTone: 'black',
    stock: 65,
    rating: 5.0,
    reviewCount: 41,
    bestFor: ['Monsoon Season', 'Bike Commute', 'Waterproof Protection'],
    seoTitle: 'Water-Resistant Nylon Tote Bag | Roll-Top Weatherproof Tote | BAZZARO',
    metaDescription: 'Monsoon-ready protection: The Water-Resistant Nylon Tote features fully seam-taped TPU-coated fabric and a roll-top closure. Never worry about wet weather again.',
    keywords: ['water resistant nylon tote', 'roll top waterproof tote bag', 'monsoon tote bag india', 'seam taped rain bag', 'bazzaro technical']
  },
  {
    group: '05-nylon-technical-collection',
    slug: 'technical-laptop-tote',
    name: 'Technical Laptop Tote',
    price: 4499,
    compareAtPrice: 6799,
    currency: 'INR',
    categorySlug: 'nylon-technical',
    subCategorySlug: 'work-laptop',
    brandSlug: 'voyage-technical',
    description: 'A structured technical tote with a shock-absorbing 15" laptop compartment, waterproof zippers, and luggage pass-through for air travel.',
    details: [
      'Ballistic nylon shell with shock-absorbing foam padding',
      'Fits up to 15" laptop and charger brick',
      'Luggage trolley pass-through sleeve',
      'AquaGuard YKK zippers throughout',
      'Wipe clean'
    ],
    material: 'Ballistic nylon with EVA foam padding',
    dimensions: '40 × 33 × 14 cm',
    sizes: ['One Size'],
    colors: ['Black', 'Navy'],
    imageTone: 'cream',
    stock: 60,
    rating: 4.9,
    reviewCount: 48,
    bestFor: ['Tech Commute', 'Business Travel', 'Laptop Protection'],
    seoTitle: 'Technical Laptop Tote Bag 15" | Weatherproof Commuter Bag | BAZZARO',
    metaDescription: 'Engineered for modern mobile professionals: The Technical Laptop Tote features shockproof 15" laptop sleeve, trolley sleeve, and ballistic nylon exterior. Shop BAZZARO.',
    keywords: ['technical laptop tote', 'weatherproof laptop tote bag', '15 inch ballistic nylon tote', 'commuter laptop bag with trolley sleeve', 'bazzaro tech']
  },
  {
    group: '05-nylon-technical-collection',
    slug: 'padded-nylon-work-tote',
    name: 'Padded Nylon Work Tote',
    price: 4799,
    compareAtPrice: 7199,
    currency: 'INR',
    categorySlug: 'nylon-technical',
    subCategorySlug: 'work-laptop',
    brandSlug: 'voyage-technical',
    description: 'Fully padded base and perimeter panels protect electronics and tablets on the move, with a dedicated interior organizer grid.',
    details: [
      'Dense 840D nylon with full perimeter padding',
      'Fits up to 15" laptop and tablet',
      'Dedicated organizer panel for cables, pens, and drives',
      'Removable shoulder strap with padded slider',
      'Wipe clean'
    ],
    material: '840D nylon with high-density foam padding',
    dimensions: '41 × 34 × 15 cm',
    sizes: ['One Size'],
    colors: ['Black', 'Olive'],
    imageTone: 'black',
    isNew: true,
    stock: 50,
    rating: 5.0,
    reviewCount: 35,
    bestFor: ['Tech Gear', 'Daily Transit', 'Device Heavy Commute'],
    seoTitle: 'Padded Nylon Work Tote Bag | 840D Tech Organizer Tote | BAZZARO',
    metaDescription: '360-degree device defense: The Padded Nylon Work Tote offers full foam perimeter protection and dedicated cable grid for multi-device carry. Order at BAZZARO.',
    keywords: ['padded nylon work tote', '840d nylon tech bag', 'padded commuter tote bag', 'protective laptop tote', 'bazzaro voyage technical']
  },
  {
    group: '05-nylon-technical-collection',
    slug: 'technical-weekender-tote',
    name: 'Technical Weekender Tote',
    price: 5499,
    compareAtPrice: 8299,
    currency: 'INR',
    categorySlug: 'nylon-technical',
    subCategorySlug: 'weekender',
    brandSlug: 'voyage-technical',
    description: 'An oversized high-capacity technical tote for multi-day trips, featuring a weather-shield zip top and detachable ergonomic shoulder harness.',
    details: [
      'Water-resistant 600D cordura nylon',
      '52 × 38 × 22 cm',
      'Weather-shield zip top and detachable padded shoulder harness',
      'Separate zippered wet/dirty clothes compartment',
      'Wipe clean'
    ],
    material: '600D water-resistant cordura nylon',
    dimensions: '52 × 38 × 22 cm',
    sizes: ['One Size'],
    colors: ['Black', 'Navy'],
    imageTone: 'cream',
    stock: 40,
    rating: 4.8,
    reviewCount: 31,
    bestFor: ['Weekend Travel', 'Gym & Flight', 'Active Sports'],
    seoTitle: 'Technical Weekender Tote Bag | Cordura Nylon Travel Duffle | BAZZARO',
    metaDescription: 'High performance weekend carry: The Technical Weekender Tote combines 600D Cordura nylon with wet/dry separation pocket and ergonomic strap. Buy at BAZZARO.',
    keywords: ['technical weekender tote', 'cordura travel duffle tote', 'water resistant weekend bag', 'gym travel weekender', 'bazzaro voyage']
  },
  {
    group: '05-nylon-technical-collection',
    slug: 'packable-nylon-weekender',
    name: 'Packable Nylon Weekender',
    price: 5799,
    compareAtPrice: 8699,
    currency: 'INR',
    categorySlug: 'nylon-technical',
    subCategorySlug: 'weekender',
    brandSlug: 'voyage-technical',
    description: 'Our largest technical tote: folds compactly into its own zip pouch for luggage stowing — ideal as an expandable return bag on trips.',
    details: [
      'Ultra-light 210D ripstop nylon with polyurethane water coating',
      '55 × 40 × 24 cm',
      'Collapses and zips into self-contained 18 × 15 cm pouch',
      'Reinforced seatbelt webbing carry straps',
      'Wipe clean'
    ],
    material: '210D ripstop nylon with PU coating',
    dimensions: '55 × 40 × 24 cm',
    sizes: ['One Size'],
    colors: ['Black', 'Olive'],
    imageTone: 'black',
    isSale: true,
    stock: 35,
    rating: 4.9,
    reviewCount: 28,
    bestFor: ['Second Travel Bag', 'Shopping Abroad', 'Expandable Luggage'],
    seoTitle: 'Packable Nylon Weekender Bag | Collapsible 55cm Travel Tote | BAZZARO',
    metaDescription: 'Travel smarter: The Packable Nylon Weekender packs into a compact pouch and expands to 55cm volume when needed. Ultra-light, water-resistant. Order at BAZZARO.',
    keywords: ['packable nylon weekender', 'collapsible travel tote', 'foldable duffle bag', 'expandable luggage tote', 'bazzaro packable tote']
  }
];

// Helper to copy directory contents recursively
function copyDir(src, dest) {
  if (!fs.existsSync(src)) return 0;
  fs.mkdirSync(dest, { recursive: true });
  let count = 0;
  for (const item of fs.readdirSync(src)) {
    const srcPath = path.join(src, item);
    const destPath = path.join(dest, item);
    const stat = fs.statSync(srcPath);
    if (stat.isDirectory()) {
      count += copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
      count++;
    }
  }
  return count;
}

// Main runner
function main() {
  console.log('Starting product sorting and organization...');
  
  // Ensure output dir
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const sortedList = [];

  for (let i = 0; i < PRODUCTS_RAW.length; i++) {
    const p = PRODUCTS_RAW[i];
    const indexStr = String(i + 1).padStart(2, '0');
    const groupDir = path.join(OUTPUT_DIR, p.group);
    const productDir = path.join(groupDir, `${indexStr}-${p.slug}`);

    fs.mkdirSync(productDir, { recursive: true });

    // 1. Copy source files from New folder / old totes if studio design tote
    const sourceMockupDir = STUDIO_SOURCE_MAP[p.slug];
    if (sourceMockupDir && fs.existsSync(sourceMockupDir)) {
      const mockupsTarget = path.join(productDir, 'source-mockups');
      copyDir(sourceMockupDir, mockupsTarget);
    }

    // 2. Copy optimized photos from public/images/products
    const webImagesTarget = path.join(productDir, 'web-images');
    fs.mkdirSync(webImagesTarget, { recursive: true });

    const pubFiles = fs.readdirSync(PUB_IMG_DIR);
    const matchingPub = pubFiles.filter(f => {
      const escaped = p.slug.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
      return new RegExp(`^${escaped}(?:-\\d+)?\\.(jpg|jpeg|png|webp)$`, 'i').test(f);
    });

    const webImagesList = [];
    matchingPub.forEach(imgFile => {
      fs.copyFileSync(path.join(PUB_IMG_DIR, imgFile), path.join(webImagesTarget, imgFile));
      webImagesList.push(`/images/products/${imgFile}`);
    });

    // Sort web images so primary is first, then -2, -3, etc.
    webImagesList.sort((a, b) => {
      const aNum = a.match(/-(\d+)\./) ? parseInt(a.match(/-(\d+)\./)[1], 10) : 1;
      const bNum = b.match(/-(\d+)\./) ? parseInt(b.match(/-(\d+)\./)[1], 10) : 1;
      return aNum - bNum;
    });

    // Assemble complete product object with full SEO
    const fullProduct = {
      id: `BAZ-${indexStr}`,
      sku: `${p.slug.toUpperCase().replace(/-/g, '_')}`,
      slug: p.slug,
      name: p.name,
      price: p.price,
      compareAtPrice: p.compareAtPrice,
      currency: p.currency,
      categorySlug: p.categorySlug,
      categoryName: CATEGORIES[p.categorySlug]?.name,
      subCategorySlug: p.subCategorySlug,
      brandSlug: p.brandSlug,
      brandName: BRANDS[p.brandSlug]?.name,
      description: p.description,
      details: p.details,
      material: p.material,
      dimensions: p.dimensions,
      sizes: p.sizes,
      colors: p.colors,
      imageTone: p.imageTone,
      isNew: !!p.isNew,
      isSale: !!p.isSale,
      stock: p.stock,
      rating: p.rating,
      reviewCount: p.reviewCount,
      bestFor: p.bestFor,
      images: webImagesList,
      primaryImage: webImagesList[0] || `/images/products/${p.slug}.jpg`,
      seo: {
        title: p.seoTitle,
        description: p.metaDescription,
        keywords: p.keywords,
        canonicalUrl: `https://www.bazzaro.com/product/${p.slug}/`,
        openGraph: {
          title: p.seoTitle,
          description: p.metaDescription,
          url: `https://www.bazzaro.com/product/${p.slug}/`,
          siteName: 'BAZZARO',
          images: [
            {
              url: `https://www.bazzaro.com${webImagesList[0] || `/images/products/${p.slug}.jpg`}`,
              width: 1200,
              height: 630,
              alt: p.name
            }
          ],
          type: 'website',
          locale: 'en_IN'
        },
        twitter: {
          card: 'summary_large_image',
          title: p.seoTitle,
          description: p.metaDescription,
          images: [`https://www.bazzaro.com${webImagesList[0] || `/images/products/${p.slug}.jpg`}`]
        },
        schemaJsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: p.name,
          description: p.description,
          image: `https://www.bazzaro.com${webImagesList[0] || `/images/products/${p.slug}.jpg`}`,
          sku: p.slug,
          brand: {
            '@type': 'Brand',
            name: BRANDS[p.brandSlug]?.name || 'BAZZARO'
          },
          category: CATEGORIES[p.categorySlug]?.name,
          material: p.material,
          offers: {
            '@type': 'Offer',
            url: `https://www.bazzaro.com/product/${p.slug}/`,
            priceCurrency: p.currency,
            price: p.price,
            availability: 'https://schema.org/InStock',
            seller: {
              '@type': 'Organization',
              name: 'BAZZARO'
            }
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: String(p.rating),
            reviewCount: String(p.reviewCount)
          }
        }
      }
    };

    // Write individual product.json
    fs.writeFileSync(path.join(productDir, 'product.json'), JSON.stringify(fullProduct, null, 2), 'utf8');

    sortedList.push(fullProduct);
  }

  // Write master sorted-list.json
  const masterJsonPath = path.join(OUTPUT_DIR, 'sorted-list.json');
  fs.writeFileSync(masterJsonPath, JSON.stringify(sortedList, null, 2), 'utf8');
  console.log(`Saved sorted catalog JSON with ${sortedList.length} products to: ${masterJsonPath}`);

  // Write master sorted-list.md
  let mdContent = `# BAZZARO Master Product Catalog (Sorted & Categorized)

Total Products: **${sortedList.length}**  
Generated: **${new Date().toISOString().slice(0, 10)}**  
Currency: **INR (₹)**  

---

## Catalog Summary by Collection

| Collection / Category | Product Count | Price Range (INR) | Material Profile |
| :--- | :--- | :--- | :--- |
| **01. BAZZARO Studio Art Totes** | 17 | ₹2,799 - ₹3,199 | 100% Heavyweight Cotton Canvas with Screenprinted Artwork |
| **02. Canvas Collection** | 8 | ₹2,299 - ₹5,499 | Heavyweight 16oz Cotton Canvas with Leather/Webbing Trim |
| **03. Leather Atelier** | 8 | ₹6,499 - ₹14,999 | Full-Grain Italian Calfskin & Pebbled Leather |
| **04. Jute & Eco Collection** | 8 | ₹1,999 - ₹4,499 | Hand-Woven Golden Jute & 100% Recycled Cotton |
| **05. Nylon & Technical Collection** | 8 | ₹2,499 - ₹5,799 | 420D/840D Ripstop & Cordura Weather-Resistant Nylon |

---

## Complete Sorted Product Index

| # | SKU | Product Name | Category | Brand | Price (INR) | Compare Price | Dimensions | Primary Image |
| :- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
`;

  sortedList.forEach((p, idx) => {
    mdContent += `| ${idx + 1} | \`${p.sku}\` | [${p.name}](file:///${path.join(OUTPUT_DIR, PRODUCTS_RAW[idx].group, `${String(idx + 1).padStart(2, '0')}-${p.slug}`, 'product.json').replace(/\\/g, '/')}) | ${p.categoryName} (${p.subCategorySlug}) | ${p.brandName} | ₹${p.price.toLocaleString('en-IN')} | ${p.compareAtPrice ? `₹${p.compareAtPrice.toLocaleString('en-IN')}` : '—'} | ${p.dimensions} | [Image](${p.primaryImage}) |\n`;
  });

  mdContent += `\n---\n\n## Detailed Product & SEO Profiles\n\n`;

  sortedList.forEach((p, idx) => {
    mdContent += `### ${idx + 1}. ${p.name} (\`${p.slug}\`)
- **SKU**: \`${p.sku}\` | **ID**: \`${p.id}\`
- **Brand**: ${p.brandName}
- **Category**: ${p.categoryName} > ${p.subCategorySlug}
- **Price**: **₹${p.price.toLocaleString('en-IN')}** ${p.compareAtPrice ? `*(Compare at ₹${p.compareAtPrice.toLocaleString('en-IN')})*` : ''}
- **Material**: ${p.material}
- **Dimensions**: ${p.dimensions}
- **Rating**: ${p.rating} ★ (${p.reviewCount} verified reviews)
- **Stock**: ${p.stock} units available
- **Description**: ${p.description}
- **Highlights**: ${p.bestFor ? p.bestFor.join(', ') : 'Everyday Carry'}
- **Key Details**:
${p.details.map(d => `  - ${d}`).join('\n')}

#### SEO & Meta Information
- **SEO Title**: \`${p.seo.title}\`
- **Meta Description**: ${p.seo.description}
- **Keywords**: \`${p.seo.keywords.join(', ')}\`
- **Canonical URL**: \`${p.seo.canonicalUrl}\`
- **OpenGraph**: Title: *${p.seo.openGraph.title}* | Image: \`${p.seo.openGraph.images[0].url}\`
- **Product Gallery Images**:
${p.images.map(img => `  - [${img}](file:///${path.join(ROOT_DIR, 'public', img).replace(/\\/g, '/')})`).join('\n')}

---\n\n`;
  });

  const masterMdPath = path.join(OUTPUT_DIR, 'sorted-list.md');
  fs.writeFileSync(masterMdPath, mdContent, 'utf8');
  console.log(`Saved sorted catalog Markdown to: ${masterMdPath}`);
  console.log('Organization complete!');
}

main();
