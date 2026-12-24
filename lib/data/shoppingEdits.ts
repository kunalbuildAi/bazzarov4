import type { Product } from "@/lib/types";
import { isCataloguePhotoReady, releasedPhoto } from "@/lib/productPhotos";
import editorialCopy from "./productEditorialCopy.json";

export type Choice = { slug: string; reason: string };
export type ShoppingEdit = {
  slug: string; title: string; seoTitle: string; description: string; intro: string;
  label: string; choices: Choice[]; sections: { heading: string; text: string }[];
  questions: { q: string; a: string }[]; links: { href: string; label: string }[];
  priceBelow?: number; min?: number;
};
const choice = (slug: string, reason: string): Choice => ({slug,reason});
const hoops = {href:"/category/jewellery/hoop-earrings/",label:"All hoop earrings"};
const drops = {href:"/category/jewellery/drop-earrings/",label:"All drop earrings"};
const huggies = {href:"/category/jewellery/huggie-earrings/",label:"All huggie earrings"};
const earrings = {href:"/category/jewellery/earrings/",label:"All earrings"};
const totes = {href:"/category/canvas/",label:"All canvas tote bags"};
const shipping = {href:"/shipping/",label:"Delivery and exchange information"};
export const shoppingEdits: ShoppingEdit[] = [
 {
  slug:"chunky-hoop-earrings",title:"Chunky Hoop Earrings",seoTitle:"Chunky Hoop Earrings in Gold Tone | BAZZARO India",label:"Silhouette",
  description:"Compare bold dome, teardrop and sculpted oval gold-tone hoop earrings. View real catalogue photos, listed dimensions and current product prices.",
  intro:"If you like a hoop that has a visibly fuller profile, start here rather than judging by diameter alone. These sculptural shapes put their volume in different places: ridged curves, a smooth elongated drop, or a broad oval.",
  choices:[
   choice("croissant-dome-hoops","Ribbed dome with visible rounded volume; the compact width-to-height profile makes the ridges the focus."),
   choice("goccia-teardrop-hoops","A longer reflective teardrop with a broader lower silhouette; try it with an open collar and hair tucked back."),
   choice("bold-sculpted-oval-huggies","A broad oval outline rather than a circular mini huggie; consider it when you want a fuller shape without a long hanging fringe."),
  ],
  sections:[
   {heading:"Diameter is not the whole story",text:"A wide tube can look bolder than a larger, very thin hoop. Look at both the outer dimensions and the front-facing width. A ridged dome adds depth through repeated curves, whereas an elongated teardrop makes a clean line down the side of the face."},
   {heading:"Keep the outfit simple",text:"Use a chunky hoop as the visible focal point beside a plain T-shirt, a smooth blouse, a blazer or a simple scarf. If you wear glasses, compare the side profile rather than assuming the hoop will clear the frame."},
   {heading:"Check fit before choosing",text:"The catalogue dimensions describe the exterior of each design. They do not guarantee the inner opening, actual weight, or a particular fit. Compare the listing with a pair already in your jewellery box and confirm closure and composition if those details matter."},
  ],
  questions:[{q:"Are chunky hoops always large?",a:"No. A smaller hoop can be visually chunky if its front-facing width is substantial. Compare both shape and dimensions."},{q:"Are these solid gold hoops?",a:"Gold-tone describes the visible finish, not solid gold. Confirm material composition on the individual listing before buying."}],
  links:[hoops,huggies,earrings],
 },
 {
  slug:"textured-hoop-earrings",title:"Textured Hoop Earrings",seoTitle:"Textured Hoop Earrings – Braided, Ribbed & Beaded | BAZZARO",label:"Surface detail",
  description:"Compare braided rope, beaded, ribbed and station hoop earrings. See the different gold-tone textures close up, with catalogue dimensions.",
  intro:"Texture changes how light moves over a hoop. A rope twist, a continuous row of beads, spaced stations or fine ribs can add interest without introducing coloured stones.",
  choices:[
   choice("corda-braided-rope-hoops","Intertwined rope lines: a clear direction of texture that pairs with plain shirts and simple knits."),
   choice("caviar-beaded-hoops","Continuous rounded beads around the hoop; good for seeing an even rhythm rather than a large sculptural dome."),
   choice("riviera-ribbed-huggies","Fine parallel ridges on a compact huggie profile."),
   choice("croissant-dome-hoops","Bolder fluted curves across a rounded front; a larger-feeling texture than Riviera."),
   choice("solis-station-hoops","Spaced beads around an open circular outline, leaving more visible space between the accents."),
  ],
  sections:[
   {heading:"Choose a texture by its spacing",text:"Caviar's repeated bead outline reads differently at a distance from Solis's separated stations. Corda's diagonal rope pattern creates a continuous directional line. Fine ribs offer another alternative if you want surface detail within a close profile."},
   {heading:"Photographs and the finish",text:"Compare the original image at full size. A strongly directional light can make raised detail look more dramatic; a gold-tone surface may also look warmer or cooler depending on light. Do not infer metal content from a photograph."},
   {heading:"Care for raised shapes",text:"Keep textured surfaces separate from keys and hard accessories. A soft dry cloth is a sensible starting point. Ask about product-specific care before using any liquid or polishing product; avoid harsh abrasion and chemicals."},
  ],
  questions:[{q:"How do beaded and station hoops differ?",a:"A beaded contour repeats rounded forms along the curve; station details leave visible spaces between accents."},{q:"Can I stack several textured designs?",a:"Yes as a styling choice, provided the actual diameters, widths and piercing placement leave enough clearance. Check each pair separately."}],
  links:[hoops,huggies,{href:"/guide/stainless-steel-pvd-care/",label:"Earring care guide"}],
 },
 {
  slug:"geometric-earrings",title:"Geometric Earrings",seoTitle:"Geometric Earrings – Squares, Discs & Organic Shapes | BAZZARO",label:"Shape",
  description:"Explore geometric gold-tone earrings, from sculpted square studs to paired discs, ovals and star outlines. Compare their actual shapes and measurements.",
  intro:"A geometric shape gives a simple outfit a defined line. Choose the kind of outline you like: a square, an angular star, a pair of softly irregular discs or a sculpted oval.",
  choices:[
   choice("quadra-hammered-studs","A square profile with an irregular-looking textured surface; a close shape with a graphic edge."),
   choice("astraea-star-hoops","A six-point angular frame with softened contours; the open outline is the main motif."),
   choice("lunaire-double-disc-drops","Two rounded discs make a layered silhouette with a softer geometry than a square."),
   choice("bold-sculpted-oval-huggies","A polished, elongated oval; its continuous rounded outline differs from a faceted shape."),
  ],
  sections:[
   {heading:"Square, star, circle or oval?",text:"Straight-edged geometry contrasts with flowing fabric, while rounder designs echo the curves of draped clothes. There is no required match to a face shape; test proportions against the neckline, hairstyle and accessories you actually wear."},
   {heading:"One strong line is enough",text:"If your clothes already carry a large geometric print, a smaller square may be the quieter option. If your outfit is solid in colour, a star or double-disc profile can add a more visible pattern without another layer."},
   {heading:"Compare dimensions in the same direction",text:"Compare length with length and width with width. A square stud and a long disc drop can have similar width but visually occupy different amounts of space below the ear. Use the product photo and listed measurements together."},
  ],
  questions:[{q:"Are geometric earrings only studs?",a:"No. Hoops, huggies and drops can all use defined geometric outlines."},{q:"Do these shapes suit everyday wear?",a:"That depends on the size and your preference. Compact shapes can be easier to coordinate; larger shapes make a more deliberate visual statement."}],
  links:[earrings,hoops,drops],
 },
 {
  slug:"floral-leaf-earrings",title:"Floral & Leaf Earrings",seoTitle:"Floral and Leaf Drop Earrings | BAZZARO India",label:"Botanical motifs",
  description:"Explore petal, blossom and monstera leaf-inspired gold-tone earrings. Compare botanical forms, original images and listed measurements.",
  intro:"Botanical earrings can be literal, abstract or ornamental. This edit brings together three different ways to wear a plant-inspired shape, without treating the word floral as a claim about the material.",
  choices:[
   choice("fleur-baroque-pearl-drops","Layered petal-like gold-tone forms; an ornate floral silhouette without an unsupported gemstone claim."),
   choice("nocturne-onyx-blossom-drops","A contrasting dark floral motif above flowing fringe; the darker top offers a different visual balance."),
   choice("palma-monstera-drops","A recognisable leaf silhouette with open cutouts; the botanical shape has more negative space than a layered flower."),
  ],
  sections:[
   {heading:"Flowers are not all the same shape",text:"A petal-like tier creates a more ornamental profile; dark blossom-and-fringe detail emphasises movement; the leaf cutout lets the background show through. These are three different outfits' focal points rather than interchangeable flower designs."},
   {heading:"Style with linen, solids or prints",text:"Try a leaf outline beside plain linen or a soft one-colour blouse. A layered floral shape can echo floral fabric, but keep other accessories understated if the fabric is already busy. A darker motif can pick up a dark neckline without matching every colour."},
   {heading:"What the product names indicate",text:"Motif names describe appearance. A flower, leaf or historical style name does not establish composition, the presence of pearl or onyx, or a manufacturing technique. Read the reviewed description and check any material requirement directly."},
  ],
  questions:[{q:"Do these contain real flowers or stones?",a:"The names refer to visual motifs. We do not infer natural materials or gemstones from the appearance."},{q:"What should I check for a longer floral drop?",a:"Look at the listed length, overall width, closure and how it might sit beside your hair and collar. Confirm weight separately if needed."}],
  links:[drops,{href:"/category/botanical-floral/",label:"Botanical canvas tote prints"},earrings],
 },
 {
  slug:"long-drop-earrings",title:"Long Drop Earrings",seoTitle:"Long Drop Earrings – 50 mm and Longer | BAZZARO",label:"Length",
  description:"Browse selected long gold-tone drop earrings with catalogue-listed dimensions of 52–65 mm. Compare fringe, petal and ornamental silhouettes.",
  intro:"When you want a visible line below the earlobe, start with the listed length. These three designs have published outer measurements over 50 mm; they differ in how their detail is distributed.",
  choices:[
   choice("solaris-fan-tassel-drops","65 × 22 mm listed profile, with a fan top and chain-fringe silhouette."),
   choice("nocturne-onyx-blossom-drops","62 × 20 mm listed profile, with a dark flower-like top and gold-tone fringe."),
   choice("fleur-baroque-pearl-drops","52 × 24 mm listed profile, with broader petal-inspired tiers instead of long chains."),
  ],
  sections:[
   {heading:"Visual movement versus a layered outline",text:"Fringe introduces several separate lines that can move with the wearer; tiered forms create a more solid silhouette. Both are long drop styles, but the detailed areas and visible negative space are different."},
   {heading:"Check where the lower edge will sit",text:"A 65 mm listing represents the outer item dimension, not a promise of where it ends on every wearer. Hold a ruler or paper strip beside the ear and consider your normal collar, hair length, glasses and any other jewellery."},
   {heading:"Keep an eye on contact points",text:"For long earrings, consider whether the lower edge would touch a high neckline, scarf or thick hair. The product's listed height cannot prove its weight or closure comfort, so confirm those details when relevant."},
  ],
  questions:[{q:"Are long danglers and drop earrings the same?",a:"The words can overlap. This edit uses the listed length and hanging outline, not a rigid trade definition."},{q:"Which pair is longest here?",a:"Solaris is listed at 65 mm, followed by Nocturne at 62 mm and Fleur at 52 mm. Fit varies by wearer."}],
  links:[drops,{href:"/style-guides/how-to-measure-drop-earrings/",label:"How to measure and choose drop earrings"},earrings],
 },
 {
  slug:"compact-earrings",title:"Compact Earrings",seoTitle:"Small and Compact Everyday Earrings | BAZZARO India",label:"Proportion",
  description:"Compare selected earrings with listed outer dimensions of 22 mm or less, including mini huggies, square studs and textured hoops.",
  intro:"A compact silhouette keeps the detail near the ear. This selection focuses on four smaller catalogue outlines, chosen by published dimensions rather than an unverified weight or comfort promise.",
  choices:[
   choice("riviera-ribbed-huggies","14 × 6 mm listed profile; a short ribbed huggie silhouette."),
   choice("quadra-hammered-studs","18 × 18 mm listed square profile; no long hanging element."),
   choice("caviar-beaded-hoops","20 × 4 mm listed dimensions; a compact bead contour."),
   choice("corda-braided-rope-hoops","22 × 5 mm listed dimensions; a slim braided outline."),
  ],
  sections:[
   {heading:"Small is a relative term",text:"A square 18 mm stud can look more prominent than a slender 22 mm hoop. Rather than relying on the word small, compare each product's width, shape and outer measurement."},
   {heading:"Consider the way the shape sits",text:"A huggie is often chosen for its close profile, while a stud creates a solid point of detail. A small hoop leaves an opening in its outline. Inner dimensions and piercing placement determine whether any particular hoop fits close."},
   {heading:"Make a practical wardrobe choice",text:"Start with the neckline and accessories you wear most days. A compact design may work beside a high collar or visible glasses, but check the actual side view and closure before treating it as a guarantee of clearance."},
  ],
  questions:[{q:"Does compact mean lightweight?",a:"Not necessarily. Dimensions and material construction affect an item's weight. Ask about weight if that is important."},{q:"Will these fit a second piercing?",a:"The outer measurements alone cannot determine fit in another piercing. Compare your piercing placement and confirm the opening and post dimensions."}],
  links:[huggies,hoops,earrings],
 },
 {
  slug:"celestial-earrings",title:"Celestial Earrings",seoTitle:"Celestial Earrings – Star and Sun Motifs | BAZZARO India",label:"Motif",
  description:"Explore star, sunburst and celestial medallion earrings. Compare three distinct gold-tone celestial silhouettes with original product photos.",
  intro:"Celestial jewellery draws its visual vocabulary from stars and radiating shapes. The three designs here offer an angular star hoop, an openwork sunburst and a round medallion-inspired drop.",
  choices:[
   choice("astraea-star-hoops","Angular star outline with a softened six-point shape; a graphic motif within a hoop."),
   choice("helios-sunburst-drops","A radial openwork halo; compared with Astraea, the detail points outward from a round centre."),
   choice("astral-solar-medallion-drops","A round frame with an ornamental medallion motif; a different balance of filled detail and open space."),
  ],
  sections:[
   {heading:"Three ways to read the celestial motif",text:"The star works through angular edges. The sunburst uses radial symmetry. The medallion-inspired form makes the circular frame and central element more important. Choose the outline you find visually compelling; these are motifs, not astrological promises."},
   {heading:"Scale the rest of your accessories",text:"The star is listed at 26 × 26 mm; the drops have longer listed profiles. Pair the more visible round motifs with a quiet neckline if you want the earring detail to stand alone."},
   {heading:"Look at the open spaces",text:"Cutouts and rings allow fabric or hair behind the piece to become part of the visible contrast. Inspect the original photo and the actual dimensions rather than relying on the symbolism of the name."},
  ],
  questions:[{q:"Are these matching sun and moon sets?",a:"No matching set is implied. Each pair is shown and priced on its individual listing."},{q:"Can I choose a celestial design for a gift?",a:"Yes, if the recipient likes star or sun motifs. Check that they wear the relevant type of earrings and confirm product composition first if necessary."}],
  links:[hoops,drops,{href:"/style-guides/how-to-choose-earrings-as-a-gift/",label:"Choosing earrings as a gift"}],
 },
 {
  slug:"gifts-under-1500",title:"Accessory Gifts Under ₹1,500",seoTitle:"Accessory Gifts Under ₹1,500 – Earrings & Totes | BAZZARO",label:"Gifting",
  priceBelow:1500,
  description:"Browse selected individual gold-tone earrings and illustrated canvas totes under ₹1,500, with actual product prices and useful gift-choice notes.",
  intro:"A useful gift starts with the recipient's habits, not a generic gift box. Choose a compact earring for someone who wears similar shapes, a more expressive outline for a statement-jewellery fan, or an illustrated tote for someone who enjoys a daily carry.",
  choices:[
   choice("riviera-ribbed-huggies","For a recipient who already wears small, close-profile earrings."),
   choice("quadra-hammered-studs","For someone who favours graphic shapes over hanging drops."),
   choice("corda-braided-rope-hoops","For the person whose wardrobe contains a lot of quiet, textured fabrics."),
   choice("goccia-teardrop-hoops","A sculptural option for someone who already likes fuller hoops."),
   choice("palma-monstera-drops","A leaf motif for someone who enjoys botanical shapes."),
   choice("garden-bloom-tote","Choose a garden-inspired linework print if jewellery preferences are uncertain."),
   choice("penguin-parade-tote","For a recipient who likes playful illustration."),
   choice("we-are-all-won-tote","A lettering-and-doodle design with a positive message."),
  ],
  sections:[
   {heading:"Pick one item, then check the total",text:"The individual prices shown use the catalogue snapshot at build time; the edit excludes products at or above ₹1,500. Delivery can affect the final total, so check the shipping policy and current price rather than assuming every delivered gift costs less than the displayed ceiling."},
   {heading:"When a tote is the easier gift",text:"A tote does not depend on an ear piercing or a preferred earring closure. Choose an artwork the recipient might enjoy, then compare published dimensions with their usual carry. Do not assume a laptop pocket, zipper or any particular weight capacity."},
   {heading:"Do not guess gift packaging",text:"These choices are individually listed accessories, not preassembled gift hampers. If you need a note, packaging, delivery date or a quantity order, contact the team for confirmation before making plans."},
  ],
  questions:[{q:"Are the prices for bundles?",a:"No. Each listed accessory has its own current catalogue price; no bundle or gift packaging is implied."},{q:"How should I handle an uncertain jewellery preference?",a:"Choose an item similar to one the recipient already wears, or choose a tote if piercing or material preferences are unknown."}],
  links:[earrings,totes,shipping,{href:"/style-guides/how-to-choose-earrings-as-a-gift/",label:"Gift-selection guide"},{href:"/corporate-gifting/",label:"Corporate gifting enquiries"}],
 },
 {
  slug:"lettering-tote-bags",title:"Lettering & Quote Tote Bags",seoTitle:"Lettering and Quote Canvas Tote Bags | BAZZARO India",label:"Printed carry",
  description:"Discover three illustrated lettering tote designs with readable graphic messages. Compare original photos and listed 36 × 38 × 12 cm dimensions.",
  intro:"A lettering tote puts the message first. Choose the typography and mood you would actually want to carry rather than treating every printed bag as a plain canvas accessory.",
  choices:[
   choice("be-kind-tote","Colourful hand-lettering in an encouraging graphic design."),
   choice("stay-safe-tote","A distinct lettering motif with a straightforward typographic focus."),
   choice("we-are-all-won-tote","The original reference reads ‘We Are All Wonderful’, with illustrated doodles around the wording."),
  ],
  sections:[
   {heading:"Read the artwork before choosing",text:"Letterforms are part of the design. Compare the original product photographs to see the message, relative size and layout. The printed wording is fixed on the pictured designs; no personalization is advertised."},
   {heading:"Check everyday carrying dimensions",text:"These listings share 36 × 38 × 12 cm catalogue dimensions. The outside measurement is not the same as usable opening width or pocket depth. Check the item you usually carry against actual details before selecting a size."},
   {heading:"Let the graphic be the focal point",text:"A typography bag can add one deliberate note to a plain outfit. If your clothes already include a large slogan or busy print, choose the bag for its message and coordinate the remaining colours rather than attempting a perfect match."},
  ],
  questions:[{q:"Can I change the printed text?",a:"The edit shows existing catalogue artwork. Custom wording is not included unless separately confirmed."},{q:"Do these totes have the same print?",a:"No. Each has its own pictured lettering design; compare the actual images and product listing."}],
  links:[totes,{href:"/category/graphic-prints/",label:"All graphic and art tote bags"},{href:"/guide/choosing-the-right-tote-size/",label:"Choosing a tote size"}],
 },
];

export const shoppingEditHref=(slug:string)=>"/edit/"+slug+"/";
export function resolveShoppingEdits(products: Product[]) {
  const bySlug = new Map(products.filter(p=>isCataloguePhotoReady(p)&&p.currency==="INR"&&Number.isFinite(p.price)&&p.price>0&&p.stock!==0).map(p=>[p.slug,p]));
  return shoppingEdits.flatMap(edit=>{
    const items=edit.choices.flatMap(c=>{
      const product=bySlug.get(c.slug);
      if(!product || (edit.priceBelow!==undefined&&product.price>=edit.priceBelow)) return [];
      const photo=releasedPhoto(product.slug);
      const source=(editorialCopy as Record<string,{primaryImagePath:string;primaryImageAlt:string}>)[product.slug];
      if (!photo?.original || !source || source.primaryImagePath!==photo.original) return [];
      return [{product,reason:c.reason,image:photo.original,alt:source.primaryImageAlt}];
    });
    return items.length >= (edit.min??3) ? [{edit,items}] : [];
  });
}
