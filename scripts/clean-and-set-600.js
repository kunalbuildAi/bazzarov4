const fs = require('fs');
const path = require('path');

const ROOT_DIR = process.cwd();
const SORTED_DIR = path.join(ROOT_DIR, 'sorted_products');
const PUB_IMG_DIR = path.join(ROOT_DIR, 'public', 'images', 'products');
const NEW_FOLDER = path.join(ROOT_DIR, 'New folder');
const OLD_TOTES = path.join(ROOT_DIR, 'old totes');

// 17 Real Products from user's New folder and old totes
const REAL_PRODUCTS = [
  {
    index: 1,
    slug: 'botanical-blush-tote',
    name: 'Botanical Canvas Tote',
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(NEW_FOLDER, 'design 1'),
    seoTitle: 'Botanical Canvas Tote Bag (₹600) | Handprinted Studio Tote | BAZZARO',
    metaDescription: 'Shop the Botanical Canvas Tote Bag by BAZZARO Studio for only ₹600. Made with 100% heavyweight cream cotton canvas with botanical blush artwork. Free shipping in India.',
    keywords: ['botanical canvas tote', 'floral tote bag', 'cotton canvas tote bag', 'cream tote bag', 'designer canvas tote 600 india']
  },
  {
    index: 2,
    slug: 'rosa-floral-tote',
    name: 'Rosa Floral Tote',
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(NEW_FOLDER, 'design 2 (3)'),
    seoTitle: 'Rosa Floral Canvas Tote Bag (₹600) | Vintage Botanical Tote | BAZZARO',
    metaDescription: 'The Rosa Floral Tote features heritage rose botanical illustration on premium ecru cotton canvas for ₹600. Generous 38x40cm volume. Order online at BAZZARO.',
    keywords: ['rosa floral tote', 'vintage rose tote bag', 'botanical tote bag', 'cotton canvas handbag 600', 'bazzaro studio tote']
  },
  {
    index: 3,
    slug: 'vintage-rose-tote',
    name: 'Vintage Rose Tote',
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(NEW_FOLDER, 'design 3'),
    seoTitle: 'Vintage Rose Canvas Tote Bag (₹600) | Heritage Floral Bag | BAZZARO',
    metaDescription: 'Shop the Vintage Rose Canvas Tote by BAZZARO Studio for ₹600. Archival rose print on heavy cotton duck with spacious interior. Handcrafted finish with pan-India delivery.',
    keywords: ['vintage rose tote bag', 'heritage canvas tote', 'printed tote bag india 600', 'aesthetic tote bag', 'bazzaro canvas tote']
  },
  {
    index: 4,
    slug: 'wildflower-tote',
    name: 'Wildflower Tote',
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(NEW_FOLDER, 'design 4'),
    seoTitle: 'Wildflower Canvas Tote Bag (₹600) | Meadow Floral Print | BAZZARO',
    metaDescription: 'Discover the Wildflower Tote from BAZZARO for ₹600. Cheerful wildflower meadow graphics printed on durable natural cotton canvas with wide shoulder drop. Shop online.',
    keywords: ['wildflower tote bag', 'meadow floral tote', 'canvas shopping bag 600', 'natural cotton tote', 'summer tote bag']
  },
  {
    index: 5,
    slug: 'rustic-bloom-tote',
    name: 'Rustic Bloom Tote',
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(NEW_FOLDER, 'design 5'),
    seoTitle: 'Rustic Bloom Canvas Tote Bag (₹600) | Earth Tone Floral | BAZZARO',
    metaDescription: 'Embrace warm earth tones with the Rustic Bloom Canvas Tote at ₹600. Built from heavy cotton canvas with reinforced base. Handcrafted luxury tote from BAZZARO.',
    keywords: ['rustic bloom tote', 'earth tone floral tote', 'heavyweight canvas tote 600', 'aesthetic canvas bag', 'bazzaro tote']
  },
  {
    index: 6,
    slug: 'penguin-parade-tote',
    name: 'Penguin Parade Tote',
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(NEW_FOLDER, 'penguin tote'),
    seoTitle: 'Penguin Parade Tote Bag (₹600) | Illustrated Animal Canvas Tote | BAZZARO',
    metaDescription: 'Add charm to your day with the Penguin Parade Tote Bag at ₹600. Screen-printed playful penguins on durable ecru canvas. Lightweight, durable, and spacious. Buy now at BAZZARO.',
    keywords: ['penguin tote bag', 'animal print tote 600', 'cute canvas tote', 'illustrated tote bag', 'whimsical tote bag']
  },
  {
    index: 7,
    slug: 'anime-art-tote',
    name: 'Anime Art Tote',
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(OLD_TOTES, 'ani 1'),
    seoTitle: 'Anime Art Canvas Tote Bag (₹600) | Japanese Illustration Carry | BAZZARO',
    metaDescription: 'Shop the exclusive Anime Art Canvas Tote by BAZZARO Studio for only ₹600. Striking Japanese anime linework on premium cotton canvas. High durability and room for tech essentials.',
    keywords: ['anime tote bag 600', 'manga canvas tote', 'japanese anime tote bag', 'aesthetic anime merchandise', 'bazzaro anime bag']
  },
  {
    index: 8,
    slug: 'manga-scene-tote',
    name: 'Manga Scene Tote',
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(OLD_TOTES, 'ani 2'),
    seoTitle: 'Manga Scene Canvas Tote Bag (₹600) | Comic Panel Art Bag | BAZZARO',
    metaDescription: 'Carry dynamic visual storytelling with the Manga Scene Tote Bag by BAZZARO for ₹600. Heavy-duty cotton canvas featuring graphic manga art. Free delivery throughout India.',
    keywords: ['manga tote bag', 'comic book tote bag', 'monochrome canvas tote 600', 'graphic tote bag', 'anime manga accessories']
  },
  {
    index: 9,
    slug: 'hogwarts-white-tote',
    name: 'White Wizarding Tote',
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(OLD_TOTES, 'aop white harry design'),
    seoTitle: 'White Wizarding Tote Bag (₹600) | Subtle Magic Fan Canvas Tote | BAZZARO',
    metaDescription: 'Understated and magical: The White Wizarding Tote features subtle mystical linework on natural ecru canvas for ₹600. Spacious, durable, and sophisticated. Order online from BAZZARO.',
    keywords: ['wizarding tote bag 600', 'magic fan tote', 'minimalist wizard tote', 'subtle fandom tote bag', 'cream canvas tote']
  },
  {
    index: 10,
    slug: 'be-kind-tote',
    name: 'Be Kind Tote',
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(OLD_TOTES, 'be kind to'),
    seoTitle: 'Be Kind Canvas Tote Bag (₹600) | Hand Lettered Slogan Tote | BAZZARO',
    metaDescription: 'Spread positivity with the Be Kind Canvas Tote Bag for only ₹600. Pure natural cotton, sturdy double stitching, and timeless script. Order your positive carry at BAZZARO.',
    keywords: ['be kind tote bag 600', 'inspirational tote bag', 'positive slogan tote', 'cotton canvas grocery bag', 'bazzaro be kind']
  },
  {
    index: 11,
    slug: 'hogwarts-blue-tote',
    name: 'Blue Wizarding Tote',
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(OLD_TOTES, 'blue aop harry potter tote bag'),
    seoTitle: 'Blue Wizarding Canvas Tote Bag (₹600) | Celestial Magic Tote | BAZZARO',
    metaDescription: 'The Blue Wizarding Tote by BAZZARO Studio features rich blue celestial and magic crest artwork on natural cotton canvas for ₹600. High capacity, durable, and stylish.',
    keywords: ['blue wizarding tote bag 600', 'harry potter aesthetic tote', 'celestial magic tote', 'blue printed canvas bag', 'bazzaro studio']
  },
  {
    index: 12,
    slug: 'chemistry-nerd-tote',
    name: 'Chemistry Nerd Tote',
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(OLD_TOTES, 'chemistry is mol'),
    seoTitle: 'Chemistry Nerd Tote Bag (₹600) | Science Molecule Canvas Tote | BAZZARO',
    metaDescription: 'Celebrate science in style with the Chemistry Nerd Canvas Tote Bag at ₹600. Accurate molecular formulas and scientific diagrams on sturdy cotton canvas. Buy at BAZZARO.',
    keywords: ['chemistry tote bag 600', 'science nerd tote', 'molecule canvas tote', 'stem gift bag', 'bazzaro science tote']
  },
  {
    index: 13,
    slug: 'garden-bloom-tote',
    name: 'Garden Bloom Tote',
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(OLD_TOTES, 'flower'),
    seoTitle: 'Garden Bloom Canvas Tote Bag (₹600) | Cottagecore Floral Tote | BAZZARO',
    metaDescription: 'Carry floral elegance with the Garden Bloom Canvas Tote for ₹600. Lush cottage garden botanical illustrations printed on durable heavyweight canvas. Shop online at BAZZARO.',
    keywords: ['garden bloom tote', 'cottagecore tote bag', 'floral canvas tote bag 600', 'botanical shopping bag', 'bazzaro floral carry']
  },
  {
    index: 14,
    slug: 'stay-safe-tote',
    name: 'Stay Safe Tote',
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(OLD_TOTES, 'stay safe'),
    seoTitle: 'Stay Safe Canvas Tote Bag (₹600) | Minimalist Typography Tote | BAZZARO',
    metaDescription: 'The Stay Safe Canvas Tote Bag features understated geometric typography and clean modern lines on natural ecru canvas for ₹600. Lightweight and strong for daily wear.',
    keywords: ['stay safe tote bag 600', 'minimalist canvas tote', 'typography tote bag', 'aesthetic cotton bag', 'bazzaro canvas']
  },
  {
    index: 15,
    slug: 'classic-canvas-mockup-tote',
    name: 'Classic Canvas Print Tote',
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(OLD_TOTES, 'tote bag mockups'),
    seoTitle: 'Classic Canvas Print Tote Bag (₹600) | Studio Edition Everyday Carry | BAZZARO',
    metaDescription: 'Shop the Classic Canvas Print Tote by BAZZARO Studio for ₹600. 38x40cm everyday carry silhouette in heavyweight cotton duck canvas. Built for longevity and effortless style.',
    keywords: ['classic canvas print tote', 'everyday canvas tote 600', 'studio edition tote bag', 'heavy cotton tote', 'bazzaro bags']
  },
  {
    index: 16,
    slug: 'artists-canvas-mockup-tote',
    name: "Artist's Canvas Tote",
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(OLD_TOTES, 'tote bag mockups (1)'),
    seoTitle: "Artist's Canvas Tote Bag (₹600) | Painterly Sketchbook Tote | BAZZARO",
    metaDescription: "Designed for creators and art enthusiasts: The Artist's Canvas Tote Bag features expressive painterly motifs on natural cotton canvas for ₹600. Practical interior pockets.",
    keywords: ['artists canvas tote bag', 'painterly tote bag 600', 'sketchbook tote', 'creative canvas tote', 'bazzaro studio']
  },
  {
    index: 17,
    slug: 'we-are-all-won-tote',
    name: 'We Are All One Tote',
    price: 600,
    compareAtPrice: 1200,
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
    sourceDir: path.join(OLD_TOTES, 'we are all won'),
    seoTitle: 'We Are All One Canvas Tote Bag (₹600) | Unity Slogan Tote | BAZZARO',
    metaDescription: 'Carry a message of unity with the We Are All One Tote for ₹600. Made with premium natural cotton canvas, spacious storage, and mindful hand-lettered print. Free shipping in India.',
    keywords: ['we are all one tote 600', 'unity slogan tote bag', 'mindful canvas tote', 'inspirational tote bag', 'bazzaro unity bag']
  }
];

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

function cleanAndRebuildSortedProducts() {
  console.log('1. Cleaning up sorted_products directory...');
  // Remove demo folders
  const demoFolders = [
    '02-canvas-collection',
    '03-leather-collection',
    '04-jute-eco-collection',
    '05-nylon-technical-collection'
  ];
  demoFolders.forEach(df => {
    const p = path.join(SORTED_DIR, df);
    if (fs.existsSync(p)) {
      fs.rmSync(p, { recursive: true, force: true });
      console.log('Removed demo folder:', df);
    }
  });

  const sortedList = [];

  REAL_PRODUCTS.forEach((p) => {
    const indexStr = String(p.index).padStart(2, '0');
    const productDir = path.join(SORTED_DIR, '01-bazzaro-studio-art-totes', `${indexStr}-${p.slug}`);
    fs.mkdirSync(productDir, { recursive: true });

    // Copy source mockups
    if (p.sourceDir && fs.existsSync(p.sourceDir)) {
      copyDir(p.sourceDir, path.join(productDir, 'source-mockups'));
    }

    // Copy web images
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

    webImagesList.sort((a, b) => {
      const aNum = a.match(/-(\d+)\./) ? parseInt(a.match(/-(\d+)\./)[1], 10) : 1;
      const bNum = b.match(/-(\d+)\./) ? parseInt(b.match(/-(\d+)\./)[1], 10) : 1;
      return aNum - bNum;
    });

    const productObj = {
      id: `BAZ-${indexStr}`,
      sku: `${p.slug.toUpperCase().replace(/-/g, '_')}`,
      slug: p.slug,
      name: p.name,
      price: p.price,
      compareAtPrice: p.compareAtPrice,
      currency: p.currency,
      categorySlug: p.categorySlug,
      categoryName: 'Canvas',
      subCategorySlug: p.subCategorySlug,
      brandSlug: p.brandSlug,
      brandName: 'BAZZARO Studio',
      description: p.description,
      details: p.details,
      material: p.material,
      dimensions: p.dimensions,
      sizes: p.sizes,
      colors: p.colors,
      imageTone: p.imageTone,
      isNew: p.isNew,
      isSale: p.isSale,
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
            name: 'BAZZARO Studio'
          },
          category: 'Canvas',
          material: p.material,
          offers: {
            '@type': 'Offer',
            url: `https://www.bazzaro.com/product/${p.slug}/`,
            priceCurrency: 'INR',
            price: 600,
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

    fs.writeFileSync(path.join(productDir, 'product.json'), JSON.stringify(productObj, null, 2), 'utf8');
    sortedList.push(productObj);
  });

  // Write sorted-list.json
  const masterJsonPath = path.join(SORTED_DIR, 'sorted-list.json');
  fs.writeFileSync(masterJsonPath, JSON.stringify(sortedList, null, 2), 'utf8');

  // Write sorted-list.md
  let mdContent = `# BAZZARO Real Products Catalog (Sorted & Verified)

Total Products: **${sortedList.length} Real Products** (All demo data removed)  
Price: **₹600** each (Compare at ₹1,200)  
Currency: **INR (₹)**  

---

## Complete Product Index (All at ₹600)

| # | SKU | Product Name | Category | Brand | Price (INR) | Compare Price | Dimensions | Primary Image |
| :- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
`;

  sortedList.forEach((p, idx) => {
    mdContent += `| ${idx + 1} | \`${p.sku}\` | [${p.name}](file:///${path.join(SORTED_DIR, '01-bazzaro-studio-art-totes', `${String(idx + 1).padStart(2, '0')}-${p.slug}`, 'product.json').replace(/\\/g, '/')}) | Canvas (Everyday) | ${p.brandName} | ₹${p.price.toLocaleString('en-IN')} | ₹${p.compareAtPrice.toLocaleString('en-IN')} | ${p.dimensions} | [Image](${p.primaryImage}) |\n`;
  });

  mdContent += `\n---\n\n## Detailed Product & SEO Profiles\n\n`;

  sortedList.forEach((p, idx) => {
    mdContent += `### ${idx + 1}. ${p.name} (\`${p.slug}\`)
- **SKU**: \`${p.sku}\` | **ID**: \`${p.id}\`
- **Brand**: ${p.brandName}
- **Category**: Canvas > Everyday
- **Price**: **₹${p.price.toLocaleString('en-IN')}** *(Compare at ₹${p.compareAtPrice.toLocaleString('en-IN')})*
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

  fs.writeFileSync(path.join(SORTED_DIR, 'sorted-list.md'), mdContent, 'utf8');
  console.log(`Saved sorted catalog Markdown to: ${path.join(SORTED_DIR, 'sorted-list.md')}`);

  return sortedList;
}

const finalProducts = cleanAndRebuildSortedProducts();

// -------------------------------------------------------------
// 2. UPDATE lib/data/products.ts
// -------------------------------------------------------------
const frontendProductsCode = `import { Product } from "@/lib/types";
import { medusaEnabled, fetchMedusaProducts } from "@/lib/medusa";

const oneSize = ["One Size"];

export const products: Product[] = ${JSON.stringify(
  finalProducts.map((p) => ({
    slug: p.slug,
    name: p.name,
    price: 600,
    compareAtPrice: 1200,
    currency: "INR",
    categorySlug: "canvas",
    subCategorySlug: "everyday",
    brandSlug: "bazzaro-studio",
    description: p.description,
    details: p.details,
    material: p.material,
    dimensions: p.dimensions,
    sizes: p.sizes,
    colors: p.colors,
    imageTone: p.imageTone,
    isNew: p.isNew,
    isSale: p.isSale,
    stock: p.stock,
    rating: p.rating,
    reviewCount: p.reviewCount,
    bestFor: p.bestFor,
    seoTitle: p.seo.title,
    seoDescription: p.seo.description,
    keywords: p.seo.keywords,
  })),
  null,
  2
)};

export const designTotes: Product[] = products;

export function toInrPrice(usdPrice: number): number {
  return 600;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string, subCategorySlug?: string): Product[] {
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
`;

fs.writeFileSync(path.join(ROOT_DIR, 'lib', 'data', 'products.ts'), frontendProductsCode, 'utf8');
console.log('Updated lib/data/products.ts: Exactly 17 real products, price ₹600.');

// -------------------------------------------------------------
// 3. UPDATE lib/data/collections.ts
// -------------------------------------------------------------
const realSlugs = finalProducts.map(p => p.slug);

const collectionsCode = `import { Collection } from "@/lib/types";
import { medusaEnabled, fetchMedusaCollections } from "@/lib/medusa";

export const collections: Collection[] = [
  {
    slug: "new-in",
    name: "New In",
    description: "The latest studio design canvas totes — updated weekly with new screen-printed editions.",
    seoDescription: "Shop the newest art-print canvas tote bags at BAZZARO Studio for ₹600.",
    productSlugs: ${JSON.stringify(realSlugs)},
  },
  {
    slug: "best-sellers",
    name: "Best Sellers",
    description: "Our most coveted illustrated canvas totes, loved across thousands of daily carries.",
    seoDescription: "Shop bestselling canvas art tote bags at BAZZARO Studio for ₹600.",
    productSlugs: ${JSON.stringify([
      'botanical-blush-tote',
      'penguin-parade-tote',
      'anime-art-tote',
      'manga-scene-tote',
      'vintage-rose-tote',
      'be-kind-tote',
      'wildflower-tote',
      'garden-bloom-tote'
    ])},
  },
  {
    slug: "everyday-essentials",
    name: "Everyday Essentials",
    description: "Do-it-all heavyweight cotton canvas totes, sized for daily utility and creative living.",
    seoDescription: "Shop everyday canvas totes for ₹600 at BAZZARO.",
    productSlugs: ${JSON.stringify(realSlugs)},
  },
  {
    slug: "new-arrivals",
    name: "New Arrivals",
    description: "Fresh graphic designs and botanical studies on cream heavyweight canvas.",
    seoDescription: "Explore the latest arrival canvas totes at BAZZARO Studio.",
    productSlugs: ${JSON.stringify([
      'botanical-blush-tote',
      'rosa-floral-tote',
      'vintage-rose-tote',
      'wildflower-tote',
      'rustic-bloom-tote',
      'penguin-parade-tote',
      'anime-art-tote',
      'manga-scene-tote'
    ])},
  },
  {
    slug: "tote-bags",
    name: "Tote Bags",
    description: "Timeless everyday carry across heavyweight cotton duck canvas.",
    seoDescription: "Shop handcrafted canvas tote bags at BAZZARO Studio for ₹600.",
    productSlugs: ${JSON.stringify(realSlugs)},
  },
  {
    slug: "signature",
    name: "Signature",
    description: "The definitive BAZZARO Studio art totes that define our visual aesthetic.",
    seoDescription: "Shop the Signature canvas tote collection at BAZZARO.",
    productSlugs: ${JSON.stringify([
      'botanical-blush-tote',
      'vintage-rose-tote',
      'penguin-parade-tote',
      'anime-art-tote',
      'classic-canvas-mockup-tote',
      'we-are-all-won-tote'
    ])},
  },
  {
    slug: "minimal-series",
    name: "Minimal Series",
    description: "Pure form and understated monochrome prints on natural ecru canvas.",
    seoDescription: "Shop the Minimal Series canvas tote collection at BAZZARO.",
    productSlugs: ${JSON.stringify([
      'stay-safe-tote',
      'hogwarts-white-tote',
      'we-are-all-won-tote',
      'classic-canvas-mockup-tote',
      'artists-canvas-mockup-tote'
    ])},
  },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

export async function getCollectionsAsync(): Promise<Collection[]> {
  if (!medusaEnabled) return collections;
  const remote = await fetchMedusaCollections();
  return remote.length ? remote : collections;
}

export async function getCollectionAsync(slug: string): Promise<Collection | undefined> {
  const list = await getCollectionsAsync();
  return list.find((c) => c.slug === slug);
}
`;

fs.writeFileSync(path.join(ROOT_DIR, 'lib', 'data', 'collections.ts'), collectionsCode, 'utf8');
console.log('Updated lib/data/collections.ts with sanitized real product slugs.');

// -------------------------------------------------------------
// 4. UPDATE backend/apps/backend/src/scripts/seed-bazzaro.ts
// -------------------------------------------------------------
const backendProducts = finalProducts.map((p) => ({
  slug: p.slug,
  title: p.name,
  material: 'canvas',
  size: 'Everyday',
  brand: 'bazzaro-studio',
  price: 600,
  compareAt: 1200,
  colors: p.colors,
  description: p.description,
  details: p.details,
  metadata: {
    material: p.material,
    dimensions: p.dimensions,
    seo_title: p.seo.title,
    seo_description: p.seo.description,
    keywords: p.seo.keywords.join(', '),
    canonical_url: p.seo.canonicalUrl,
    details: p.details
  }
}));

const seedScriptContent = `import { MedusaContainer } from "@medusajs/framework";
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
  return size.toLowerCase().replace(/ & /g, "-").replace(/\\s+/g, "-");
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

const PRODUCTS: RawProduct[] = ${JSON.stringify(backendProducts, null, 2)};

const COLLECTIONS = [
  {
    slug: "new-in",
    name: "New In",
    description: "The latest BAZZARO Studio art totes.",
    productSlugs: ${JSON.stringify(realSlugs)}
  },
  {
    slug: "best-sellers",
    name: "Best Sellers",
    description: "Our most popular illustrated canvas totes.",
    productSlugs: ${JSON.stringify([
      'botanical-blush-tote',
      'penguin-parade-tote',
      'anime-art-tote',
      'manga-scene-tote',
      'vintage-rose-tote'
    ])}
  },
  {
    slug: "everyday-essentials",
    name: "Everyday Essentials",
    description: "Heavyweight canvas totes sized for daily life.",
    productSlugs: ${JSON.stringify(realSlugs)}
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
      handle: \`\${m.slug}-\${sizeSlug(size)}\`,
      is_active: true,
      parent_category_id: parentIdByMaterial[m.slug],
    }))
  );
  const { result: childCats } = await createProductCategoriesWorkflow(container).run({
    input: { product_categories: childInputs },
  });
  const childIdByKey = Object.fromEntries(
    MATERIALS.flatMap((m) => SIZES.map((size) => [\`\${m.slug}:\${size}\`, childCats.find((c) => c.handle === \`\${m.slug}-\${sizeSlug(size)}\`)!.id]))
  );

  // Products
  logger.info(\`Seeding \${PRODUCTS.length} products at ₹600 each...\`);
  const { result: createdProducts } = await createProductsWorkflow(container).run({
    input: {
      products: PRODUCTS.map((p) => ({
        title: p.title,
        handle: p.slug,
        description: p.description,
        status: ProductStatus.PUBLISHED,
        category_ids: [childIdByKey[\`\${p.material}:\${p.size}\`]],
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
          sku: \`\${p.slug}-\${color}\`.toUpperCase().replace(/\\s+/g, "-"),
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

  logger.info(\`Bazzaro seed complete: \${PRODUCTS.length} products @ ₹600. All demo data removed.\`);
}
`;

fs.writeFileSync(path.join(ROOT_DIR, 'backend', 'apps', 'backend', 'src', 'scripts', 'seed-bazzaro.ts'), seedScriptContent, 'utf8');
console.log('Updated backend seed script with 17 real products at ₹600.');

// -------------------------------------------------------------
// 5. UPDATE lib/data/orders.ts
// -------------------------------------------------------------
const ordersCode = `export type OrderStatus = "processing" | "shipped" | "delivered";

export interface OrderItem {
  slug: string;
  name: string;
  price: number;
  currency: string;
  qty: number;
  size?: string;
  color?: string;
}

export interface Order {
  id: string;
  placedAt: string;
  status: OrderStatus;
  total: number;
  currency: string;
  items: OrderItem[];
  trackingNumber?: string;
  eta?: string;
}

export const mockOrders: Order[] = [
  {
    id: "BAZ-2026-0042",
    placedAt: "2026-07-21",
    status: "delivered",
    total: 1200,
    currency: "INR",
    items: [
      {
        slug: "botanical-blush-tote",
        name: "Botanical Canvas Tote",
        price: 600,
        currency: "INR",
        qty: 1,
        color: "Ecru / Blush Floral",
      },
      {
        slug: "rosa-floral-tote",
        name: "Rosa Floral Tote",
        price: 600,
        currency: "INR",
        qty: 1,
        color: "Ecru / Rosa Vintage",
      },
    ],
    eta: "Delivered 2026-07-28",
  },
  {
    id: "BAZ-2026-0038",
    placedAt: "2026-07-14",
    status: "delivered",
    total: 600,
    currency: "INR",
    items: [
      {
        slug: "penguin-parade-tote",
        name: "Penguin Parade Tote",
        price: 600,
        currency: "INR",
        qty: 1,
        color: "Ecru / Penguin Monochrome",
      },
    ],
    eta: "Delivered 2026-07-20",
  },
  {
    id: "BAZ-2026-0031",
    placedAt: "2026-07-02",
    status: "delivered",
    total: 600,
    currency: "INR",
    items: [
      {
        slug: "anime-art-tote",
        name: "Anime Art Tote",
        price: 600,
        currency: "INR",
        qty: 1,
        color: "Ecru / Anime Ink",
      },
    ],
    eta: "Delivered 2026-07-08",
  },
];
`;

fs.writeFileSync(path.join(ROOT_DIR, 'lib', 'data', 'orders.ts'), ordersCode, 'utf8');
console.log('Updated lib/data/orders.ts with real product items at ₹600.');
