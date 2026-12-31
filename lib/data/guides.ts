import { Guide } from "@/lib/types";
import { wordpressEnabled, fetchWordPressGuides } from "@/lib/wordpress";
import { preferReviewedGuide } from "@/lib/guideSync";
import { expandLegacyGuide, legacyGuideMeta } from "@/lib/data/legacyGuideExpansion";
import { morningGuides } from "@/lib/data/journalMorning";

const sourceGuides: Guide[] = [
  ...morningGuides,
  {
    slug: "huggie-vs-hoop-earrings",
    title: "Huggie vs Hoop Earrings: How to Choose the Right Size",
    excerpt: "Compare smaller huggies with classic round hoops and sculptural statement hoops, using real catalogue dimensions and fit checks.",
    category: "Jewellery Guide",
    publishedAt: "2026-12-24",
    readTime: "7 min read",
    content: [
      "A huggie is a hoop designed to sit close to the earlobe. A regular hoop can leave a much larger gap below the ear, while a chunky hoop refers mainly to the thickness or volume of the design. The categories overlap: you can have a chunky huggie or a slim, wide hoop. The best pair is the one whose opening matches your piercing and whose outline gives you the look you want. Before you shop, learn what to measure, which details matter and how different shapes compare using actual BAZZARO catalogue dimensions.",
      "## What is the difference between huggies and hoop earrings?",
      "A huggie usually has a compact ring or oval profile, which makes it a useful starting point if you prefer jewellery close to your ear. A hoop is any earring with a loop-like outline, including round, oval, open and sculptural styles. It can sit very close or extend beyond the lobe. The term tells you about the shape rather than the exact size. A visibly chunky earring may still have a small opening if most of the volume comes from a thick band.",
      "## What size should huggie earrings be?",
      "There is no universal perfect huggie size. Two people with different piercing positions can wear the same earring with completely different results. The critical measurement is the usable inside opening, not necessarily the dimension printed in the product title. On a regular circular hoop, inside diameter is the space across the empty opening. Outer diameter includes the metal on both sides. If the product is asymmetric, an oval or a sculptural shape, check the interior height and width rather than expecting a single diameter to answer the fit question.",
      "The piercing height and ear shape matter. Someone whose healed lobe piercing is relatively close to the bottom edge may find a comparatively small opening suitable. Someone whose piercing is higher or whose lobe is fuller may need more room. A huggie should never pinch just because it is meant to hug the ear. If an earring is difficult to insert or close, do not force it. Ask a qualified piercer about size or fit, particularly if you are choosing jewellery for a sensitive, stretched, newly pierced or unusually positioned ear.",
      "## How to measure at home before buying",
      "Use a small ruler with millimetre markings and stand in front of a mirror. With the lobe relaxed, compare the centre of the healed piercing with the nearest lower edge where the hoop would pass around it. Do not squeeze your ear to get a smaller measurement. Note the approximate distance, then ask for the earring's internal opening if the listing only gives external measurements. That internal opening needs room for the shape of your own ear; a diagram or size label is not a promise of fit.",
      "A second method is to take a pair you already wear comfortably and measure it on a flat surface. With the closure shut, measure the open space inside the hoop and then its outer width. Record both numbers. For an oval, note the inside height and width separately. Compare the position and shape of the post or hinge too. This is more useful than relying on a photograph shown on somebody else's ear, because camera distance, the model's lobe and viewing angle all change the apparent scale.",
      "A simple geometry example shows why the distinction exists. Imagine a circular hoop measuring 16 mm across the exterior, with a consistent 2 mm band on both sides. Its idealised inside opening would be roughly 12 mm. That calculation assumes a uniform round band and does not account for the hinge, post or decorative protrusions. Do not apply it blindly to ribbed huggies or teardrop pieces. Use it to understand why you should compare the actual inside opening instead of buying by the larger external number.",
      "## How big are BAZZARO huggie and hoop earrings?",
      "The following examples use catalogue-listed dimensions, not individually measured inner openings. Start with Riviera Mini Ribbed Huggies at 14 × 6 mm. The ribbed detail gives this compact shape definition. If you want a larger outline without a broad surface, compare Aurelia Polished Tubular Hoops, listed at 25 mm diameter with a 3 mm tube. Solis Orbit Station Bead Hoops are listed at 32 mm diameter and introduce spaced bead details. These are different visual choices rather than an arbitrary small, medium and large size scale.",
      "For a more pronounced shape, compare Croissant Dôme Chunky Hoops at 24 × 10 mm with Bold Sculpted Oval Huggies at 28 × 18 mm. Notice how the second number can be as important as overall height: a broad, curved design will usually look more substantial than a thin circular outline. The 22 × 5 mm Corda Braided Rope Hoops add texture without the same broad surface. The best comparison is to hold a ruler beside an earring you own and picture the actual outline at its stated external size.",
      "One mistake when shopping online is treating every dimension in a list as an inner diameter. Some dimensions describe total height and width, while a tube measurement describes the band. An available photograph may reveal the visual form, but it cannot reliably tell you the shape of the inside passage or the position of the post. Check the product listing for details and ask the seller if a precise clearance matters. The catalogue dimensions above help distinguish silhouettes; they do not establish which design will fit a particular lobe.",
      "## What is the best size for hoop earrings?",
      "Start with the occasion and the visual result rather than seeking a universally recommended number. For a nearly unobtrusive outline, compare a compact huggie with the earrings you already wear. If you want a circle visible below the lobe, a design such as the listed 25 mm Aurelia is a point of comparison. For an accessory that stands out against plain clothes, a broad fluted shape or a larger beaded outline offers two quite different ways to make a statement.",
      "Think about your day as well. On a commute involving a helmet, headset or scarf, a piece that catches or presses may be unsuitable even when it looks attractive. Do not compromise the fit of a helmet or other protective equipment for jewellery; remove earrings if they interfere. Long hair can also catch around open or ornate designs. For an evening event, you might instead want a shape visible behind loosely styled hair. Try an existing pair with the clothing you actually plan to wear, and choose your next piece accordingly.",
      "## Closures, comfort and styling more than one piercing",
      "Check the closure type before buying: some hoop earrings use a hinged or click-style closure, others may have posts, latches or different fittings. A closure visible in a photograph is not a guarantee of the specific fitting unless the listing confirms it. Consider how easily you can handle the piece, whether a decorative edge protrudes towards the ear and whether your fingers can reach the opening. Weight is another separate attribute: a broad silhouette does not reliably tell you whether the earring is heavy, light, solid or hollow.",
      "If you have multiple healed piercings, look at how the actual pieces sit together. A substantial hoop in the first piercing can make a second compact earring hard to see. You may prefer a thinner outline or a small stud beside it. Make sure the jewellery is not rubbing or pressing against its neighbour. It is sensible to buy a single pair first and see how it works with pieces you already own instead of choosing a whole stack from a photograph. If several piercings are involved, individual fit and clearance still matter more than styling conventions.",
      "## Questions worth asking before you order",
      "Can you wear huggies every day? Many people like a compact outline for everyday styling; whether a particular earring is suitable for your routine depends on fit, closure, weight and the finish. Remove jewellery before sleeping, exercising or activities where it may snag. Follow the actual care directions on the listing and avoid assuming that a gold-tone surface can be exposed repeatedly to water, chemicals or abrasion without change.",
      "Are huggie earrings solid gold? The word huggie describes a style, not a metal. Gold-tone describes the finish colour and is not a claim of solid gold, gold content or a particular plating specification. For any base-metal or finish detail, consult the particular earring's listing. If you have a known metal sensitivity, check documented material information rather than relying on a styling label or informal claims.",
      "Before purchasing, compare the stated dimensions with a pair you already own, inspect the front and side profile, verify the closure and check available sizes and delivery terms. If a close fit is essential, confirm the actual inner measurements first. You can explore the huggie and hoop collections below to compare different forms while staying within the same overall aesthetic. Choosing between huggies and hoops is ultimately a question of fit and proportion; start with those, and the style choice becomes much easier.",
    ],
  },
  {
    slug: "earrings-for-office-and-evenings",
    title: "Everyday Earrings for Office, Dinner and Celebrations",
    excerpt: "Choose earrings by silhouette, length and clothing neckline, with examples for everyday dressing, office wear and occasions.",
    category: "Styling",
    publishedAt: "2026-12-24",
    readTime: "7 min read",
    content: [
      "The best everyday earrings are the ones that fit real days: catching an early metro, sitting through meetings, wearing a cotton kurta, and changing for dinner without carrying an entirely separate wardrobe. Instead of choosing jewellery for every possible outfit, build a small collection with a few different shapes. A compact pair, a visible hoop and a pair of longer drops can cover surprisingly varied looks. This guide uses BAZZARO catalogue dimensions and practical Indian outfit combinations to help you choose the right pair, not just the one that looks striking in a close-up photograph.",
      "## Start with three silhouettes, not ten similar pairs",
      "Studs place the decorative surface close to the earlobe. They can create a compact, geometric or textured accent, which makes them useful when an outfit already has a collar or prominent fabric details. A huggie or small hoop adds curved definition around the ear; a slim medium hoop gives the outline more visibility. Drops extend below the lobe and can have a different presence depending on their length, shape and movement. These are useful categories to compare, even though the individual pieces can vary enormously.",
      "For a starter wardrobe, first check what you already own. If your favourite everyday earrings are a simple pair of studs, a medium hoop gives you more variety than a second pair of similar studs. If you mostly wear broad hoops, a compact pair may be useful on days when you have a headset, a high-neck top or a scarf. Add longer drops only if you have outfits or occasions that you would genuinely wear them with. Buying by missing silhouette rather than by trend is a practical way to avoid duplicates.",
      "## Which earrings work for office wear?",
      "Consider your workplace dress expectations and tasks. There is not one rule for offices across India: a formal client presentation, a creative studio, a uniformed workplace and a home-office video call all have different needs. For a formal look, compact earrings are often an easy starting point because they add detail without competing with a structured outfit. A medium hoop can also feel appropriate in many settings; choose a size that feels comfortable and suitable to your own workspace rather than assuming all hoops are informal.",
      "BAZZARO's Riviera Mini Ribbed Huggies measure 14 × 6 mm in the catalogue and create a small curved outline. Quadra Hammered Molten Studs are listed at 18 × 18 mm, making them a compact square shape with a textured face. They provide two different accents with a plain shirt, a cotton kurta or a minimal blouse. If you want a round shape visible outside your hairline, Aurelia Polished Tubular Hoops are listed at 25 mm diameter with a 3 mm tube. These are external catalogue dimensions; the actual fit, comfort and closure need individual consideration.",
      "On a day filled with calls, check whether your headset presses against the part of your ear where the jewellery sits. A smaller design might be easier to wear, but this depends on the headset and your earrings. If wearing a helmet or protective equipment on the commute, prioritise its correct fit, and remove earrings if necessary. If you work around moving machinery or in any setting with jewellery restrictions, follow the workplace's safety rules rather than styling advice. The most versatile pair is the one you can actually wear without unnecessary adjustment.",
      "## Everyday earrings with a kurta, cotton saree or salwar suit",
      "A plain straight-cut cotton kurta leaves room for a modest curved or sculptural earring. Try a small hoop to echo a round neckline, or a square stud against a simple vertical line. With a high band collar, studs are one option because they add a small accent higher on the ear. If the kurta has a deep neckline and little embroidery, a medium hoop can introduce a clear shape without requiring a necklace. These are starting points, not rules; the overall look is more important than matching shapes exactly.",
      "If your cotton saree has strong block prints, a visually simple metal-toned outline can provide contrast without adding another competing pattern. A plain saree with a contrasting border may give you more freedom to try texture. The Corda Braided Rope Hoops, listed at 22 × 5 mm, create a narrow outline with braided details. For a salwar suit with an embroidered dupatta, consider how much of the design sits near the face and whether the earring might catch on the fabric. Smaller hoops or studs are a useful comparison when the clothing already has prominent details.",
      "## Styling with shirts, blazers, denim and dresses",
      "A collared shirt creates structure around the neck. Pair it with a sculptural stud for an understated detail, or try a slim round hoop if you want a softer outline against straight lines. With a blazer, an earring can become the accent even when lapels or buttons make a necklace less visible. A monochrome shirt and trousers can also handle a more textured pair: a ribbed or braided surface brings contrast even without colourful stones. On the other hand, a heavily patterned shirt may suit a simpler outline that does not introduce another competing design.",
      "With denim and a white T-shirt, almost any single distinct silhouette can be the main accessory. The listed 24 × 10 mm Croissant Dôme Chunky Hoops give a broad fluted profile, while Aurelia offers a more open shape. A T-shirt tucked into relaxed jeans with one strong earring and a simple watch looks different from the same outfit with several layered accessories. For a plain dress, experiment with either a broad hoop or an elongated drop rather than assuming an occasion dress automatically needs more jewellery.",
      "## From a workday to a dinner plan",
      "If your afternoon ends at a restaurant or an informal event, you do not necessarily need to change every piece of jewellery. One approach is to wear the compact earrings all day and keep the clothing change simple. Another is to substitute a more substantial profile for the compact pair after work. Corda Braided Rope Hoops introduce a textured accent, and Goccia Molten Teardrop Hoops, catalogued at 30 × 16 mm, have a broader sculptural teardrop shape. These can serve as distinct visual options if you currently own only simple round hoops.",
      "## Earrings for celebrations without overcomplicating the look",
      "For an evening celebration, the design's length can change how an outfit feels. Lunaire Double Molten Disc Drops are listed at 44 × 22 mm and have a doubled disc silhouette. Solaris Fan Palm Cascade Drops measure 65 × 22 mm in the catalogue, with a much longer outline. Try considering both against the actual neckline rather than comparing their photographs at different scales. A simple silk saree or open-neck dress may leave enough space for a long shape, while an embellished neckline can be balanced with a more compact earring.",
      "An updo or hair tucked behind the ear makes the shape more visible, but long earrings also need enough room to move without catching your hair or dupatta. Try the outfit and jewellery together before leaving, and sit, walk and turn your head naturally. If an earring pulls, rubs or catches, a different silhouette may work better. Avoid classifying a pair as festive solely by colour: a textured gold-tone stud can also be a deliberate choice with elaborate clothes, while longer drops can make a minimal dress feel more dressed up.",
      "## Match the visual weight, not just the colour",
      "Rather than following strict rules for face shapes or skin tones, compare how the jewellery feels with a particular outfit. A wide band draws attention to a different area than a fine loop. A long narrow piece adds a vertical element, whereas a round hoop repeats curves. Contrast can be effective; matching every element is not necessary. If a collar, print or necklace already draws attention towards your face, decide whether the earrings should echo it, balance it or remain deliberately quiet.",
      "Similarly, gold-tone and silver-tone describe colour rather than automatically telling you the metal or quality of the finish. Read the listing for relevant material and care information. Mixing a warm-toned accessory with a cooler outfit can be an intentional contrast; there is no skin-tone formula you must follow. You can also use your existing jewellery as a comparison: what are the finishes, textures and sizes you actually reach for? Choose the pair that complements the things you wear rather than a hypothetical wardrobe.",
      "## A simple buying checklist",
      "Before choosing a pair for everyday wear, ask five questions. Does its external size make sense beside my existing earrings? Is the closure type stated and something I am comfortable using? Does it fit the way I prefer? Will it work with my usual collars, scarves, headsets and hair? Is the finish and care information clear? For a gold-tone design, do not mistake the colour name for a statement of solid gold. If a material claim or fit detail matters to you, ask for the relevant information before placing an order.",
      "If you are buying just one pair, compare the compact Riviera or Quadra with a medium outline such as Aurelia. If you already own a compact pair you like, consider a different silhouette instead. If you are shopping for an occasion, consider the length of Lunaire or Solaris against the exact outfit. Use the links below to inspect the actual product pages and compare dimensions, current price and stock. The goal is a small earring wardrobe that works with your life, not a drawer full of pieces that are rarely worn.",
    ],
  },
  {
    slug: "choosing-the-right-tote-size",
    title: "Canvas Tote Bag Size Guide for College and Work",
    excerpt: "Compare 36 × 38 × 12 cm and 38 × 40 × 14 cm BAZZARO tote sizes, then measure your books, everyday essentials and any laptop sleeve before choosing.",
    category: "Canvas Carry",
    publishedAt: "2026-04-01",
    readTime: "7 min read",
    content: [
      "For college and work, compare the listed 36 × 38 × 12 cm and 38 × 40 × 14 cm tote designs first. These are exterior dimensions, not guaranteed usable space. Measure your longest daily item, including any laptop sleeve or folder, and check the bag opening, handle clearance and any stated pockets separately. A college student's daily notebook and water bottle are a different combination from an office worker's laptop sleeve and lunch box. This guide explains how to measure your essentials, compare the BAZZARO catalogue sizes and identify details worth checking before placing an order. You do not need to guess whether a tote will be useful from a photograph alone.",
      "## First, understand the three bag dimensions",
      "A tote is often listed with two main measurements and a third depth measurement. The main measurements describe its approximate exterior width and height, while depth usually describes the space created by the base or gusset. A gusset is a fold or panel that gives the bag more shape when items go inside. It does not mean the entire bag is rigid or rectangular. The cloth can fold around bulky objects, the seams can reduce the available interior space, and the actual opening may be narrower than the exterior width.",
      "Also check whether the handles are included in the height measurement. A product photographed with long handles can look much larger than its bag body. You are interested in the usable compartment for the things you carry, separately from the space required for your hand or shoulder. If one listing gives centimetres and another inches, convert them before comparing. One inch is 2.54 centimetres. Do not assume that a numeric size written without a unit describes the same measurement as another seller's size label.",
      "## Compare BAZZARO's listed tote sizes",
      "Rustic Bloom and Garden Bloom are catalogue-listed at 38 × 40 × 14 cm. The Penguin Parade, Be Kind and Stay Safe totes are listed at 36 × 38 × 12 cm. The larger measurements suggest a different exterior footprint and deeper base, but do not establish a measured carrying capacity or exact inside dimensions. If two tote styles have the same stated size, their visual prints may be the main reason to choose one instead of the other; check the product page for actual construction and current availability.",
      "## What size canvas tote bag is good for college?",
      "Start with the longest item you routinely carry. A notebook, folder or sketchbook may be larger than the paper it holds because of its covers, spiral binding or protective case. Standard A4 paper is 21 × 29.7 cm; measure your actual A4 folder, including its edges, rather than assuming those paper measurements describe everything in your bag. Place the items for a typical day on a table and arrange them as they would sit inside the bag. Then compare the longest and widest arrangement with the listed exterior height and width.",
      "For a college day with one notebook, a wallet and a water bottle, you might need a different configuration from an architecture class involving larger drawings or textbooks. A soft tote can suit smaller daily items, but a bulky folder or multiple heavy books may make a different bag more suitable. If your schedule frequently involves large or awkward materials, verify the usable opening and intended load with the seller. Do not buy extra depth on the assumption that a fabric bag is designed to carry a particular amount of weight.",
      "Think about access when travelling between classes. You may need a student ID or keys quickly while keeping a wallet less exposed. A small inner pocket can be useful for organisation, but its presence and closure must be confirmed on the individual listing. A pouch is another way to keep small belongings together. Pack the water bottle upright where possible, and place wet or leaking items inside a separate protective container rather than directly against printed fabric or notebooks.",
      "## Can a canvas tote hold a laptop for work?",
      "Some canvas totes are designed around laptops and others are not. Laptop advertising often uses a screen diagonal, such as 13 or 15 inches. That number does not tell you the actual full device width, height or thickness. Measure the laptop you own including its case or sleeve, and check whether the bag opening and internal compartment have enough space. A sleeve can make a device noticeably wider; take its measurements rather than adding a guessed amount to a screen diagonal.",
      "A tote with enough exterior width may still have an opening that does not comfortably admit the laptop, or the base may become crowded when you add a charger, lunch box and bottle. A fabric tote without a specifically documented padded compartment and protective construction is not automatically a laptop bag. Do not treat the examples above as verified laptop compatibility. If carrying a device is the main purpose, ask about the usable internal size, fastening, padding and intended load before ordering, or choose a purpose-built carrying case when protection is essential.",
      "## Do you need a college tote bag with a zip?",
      "A zipper, snap closure and open top serve different purposes. A full-length zip can reduce the exposure of belongings when it is closed, while an open top can make frequently used items easier to reach. A pocket zip is not the same as a zip across the bag opening. Some product photographs emphasise the exterior print while showing little about the top edge or pockets. Look for a description of the actual closure, and ask the seller if the picture or listing does not make it clear.",
      "On a crowded commute, consider how you carry your belongings as well as the bag's description. Secure phones, wallets and travel documents appropriately, and be mindful of where the opening sits. Even a zipped bag is not a theft-proof or waterproof container. If secure closure is a priority, choose a verified fastening rather than relying on a broad term such as everyday carry. The BAZZARO catalogue examples are offered here as size and print comparisons, not a promise that every model has a zip or the same interior layout.",
      "## How to choose a print and check your handle fit",
      "Garden Bloom has botanical artwork and a light background in the source product view. Be Kind uses a graphic typographic design; Penguin Parade and Stay Safe offer differently themed illustrations. Floral prints can work particularly well when your clothing is relatively simple and the bag becomes the main visual accent. A lettering or graphic print is another option if you like a more expressive detail. The useful question is whether you enjoy the artwork with several of the outfits you already own, rather than whether the print follows a particular trend.",
      "Handle drop is the distance from the bag's upper edge to the top of its handles when held in a carrying position. If you prefer shoulder carry, check whether that gives you enough room over your usual clothes. A coat, jacket or bulky winter layer can change that clearance. Compare the measurements with a bag you already carry comfortably, and inspect the actual handle details on the product page. A model photograph can help communicate the look, but everyone's shoulder position and build are different.",
      "## Cleaning and daily organisation",
      "Canvas describes a woven fabric structure and does not by itself establish an exact fibre composition, treatment, coating, wash method or load capacity. Follow the product-specific care guidance; printed surfaces may react differently to cleaning. If the instructions recommend spot cleaning, use the recommended approach and avoid harsh chemicals or aggressive scrubbing. Do not assume every printed tote is machine washable. Keeping pens capped, food in closed containers and damp belongings separate from the fabric may reduce avoidable staining.",
      "At the end of a college or office day, empty the bag and remove loose receipts, crumbs or objects sitting at the bottom. Let any damp areas dry appropriately according to the care instructions before putting the tote away. Inspect seams and handles periodically for visible wear, and avoid continuing to carry items in a damaged bag. If you regularly overload the same tote, reconsider the type of bag rather than assuming a thicker-looking exterior guarantees additional capacity.",
      "## Your final checklist before ordering",
      "Measure your largest notebook or sleeved device, compare the full set of belongings with the stated bag measurements, verify the usable opening and check the fastening. For shoulder carry, check the handle drop and compare it with your usual bag. Confirm pocket details, the intended use and product-specific care directions. Then choose the print that fits your wardrobe from the current collection. Check the actual price, stock and delivery or exchange terms on the product page rather than relying on an older guide or sales image.",
      "For a comparison across BAZZARO styles, look at Garden Bloom and the more compact listed Be Kind or Penguin Parade designs, particularly if you want to choose between the two catalogue size groups. If the exact opening size, zip arrangement or device compatibility is essential, ask about these details before you buy. Choosing a tote for everyday life is about knowing what you need it to do and picking a bag whose verified details match those needs, rather than stretching the meaning of a stylish product photo.",
    ],
  },
  {
    slug: "stainless-steel-pvd-care",
    title: "Stainless Steel Gold-Tone Care: The Anti-Tarnish Manual",
    excerpt: "A practical routine for caring for stainless steel earrings and keeping gold-tone finishes looking their best.",
    category: "Jewellery Care",
    publishedAt: "2026-06-15",
    readTime: "4 min read",
    content: [
      "Stainless steel is corrosion-resistant, but no jewellery finish is indestructible. Gold-tone surfaces can be affected by repeated exposure to moisture, sweat, abrasion and cosmetics.",
      "For longer-lasting finishes, remove earrings before bathing, swimming or exercising when possible. Dry them after incidental moisture exposure, and avoid direct contact with perfume and cleaning products.",
      "To maintain mirror luster, simply rinse with lukewarm water and mild organic soap if needed, then wipe dry with a soft cloth. Store each pair in its unbleached linen pouch when traveling to prevent scratch friction from keys or other hard items.",
    ],
  },
  {
    slug: "lost-wax-casting-atelier",
    title: "Precision Metallurgy: From Sculpted Wax to Surgical Steel",
    excerpt:
      "How lost-wax casting can create sculptural shapes and the design details to consider when shopping for earrings.",
    category: "Craftsmanship",
    publishedAt: "2026-06-01",
    readTime: "5 min read",
    content: [
      "Lost-wax casting begins with a model, traditionally shaped from wax. The method can reproduce sculptural forms and organic curves. Actual manufacturing methods vary by product.",
      "Once perfected, the wax form is encased in a ceramic investment plaster and placed in a high-temperature kiln. The wax melts away entirely, hence 'lost wax', leaving behind a pristine negative cavity of microscopic precision.",
      "After casting, metal pieces can be polished and finished. When choosing earrings, check the actual product material, dimensions, closure type and finish; a finish description does not prove a lifetime warranty.",
    ],
  },
  {
    slug: "bespoke-gifting-etiquette",
    title: "The Art of Corporate & Wedding Gifting",
    excerpt:
      "Why mass-produced corporate swag is obsolete, and how to create lasting memory with personalized wax-sealed luxury suites.",
    category: "Gifting Suites",
    publishedAt: "2026-05-20",
    readTime: "4 min read",
    content: [
      "In an era overwhelmed by ephemeral plastic novelty items, executive recipients appreciate weight and silence. A thoughtful gift should feel like an heirloom from the very moment the wax seal is broken.",
      "For corporate or wedding gifting, choose pieces based on the recipient and the occasion. Contact BAZZARO to confirm product materials, available packaging and customization options.",
      "Confirm quantities, delivery timelines, packaging and any custom work with the gifting team before placing an order.",
    ],
  },
  {
    slug: "how-to-style-a-tote-bag",
    title: "How to Style Architectural 18oz Canvas",
    excerpt:
      "A structured canvas silhouette is an architectural carrying object. Here is how to pair it with fluid tailoring and raw denim.",
    category: "Styling",
    publishedAt: "2026-05-02",
    readTime: "4 min read",
    content: [
      "Heavyweight 18oz canvas reads best when it does not fight the rest of your silhouette. Pair it with raw selvedge denim, oversized trench coats, or clean monochrome tailoring.",
      "Carried by the reinforced top handles, the tote sits close to the body and creates an intentional vertical line. Slung over the shoulder, the 28cm handle drop settles naturally under the arm.",
      "Allow the canvas to break in gracefully. Like raw Japanese denim, unbleached cotton duck canvas softens and records the contours of your daily commutes without sacrificing structural integrity.",
    ],
  },
  {
    slug: "caring-for-canvas-totes",
    title: "A Guide to Caring for Archival Canvas Carry",
    excerpt:
      "Simple cleaning and storage habits for heavyweight canvas tote bags.",
    category: "Care",
    publishedAt: "2026-04-18",
    readTime: "3 min read",
    content: [
      "Natural unbleached duck canvas softens gracefully over time. Small smudges can be spot-cleaned with a cool damp cloth and mild organic soap rather than washing the entire tote.",
      "Printed or dyed canvas can be sensitive to harsh chemicals. Avoid chlorine bleach and solvents; test a mild cleaner on an inconspicuous spot first.",
      "Air dry flat or hang away from harsh direct sunlight. Never tumble dry: gentle air drying keeps the canvas weave taut and the solid brass hardware spotless.",
    ],
  },

];

export const guides = sourceGuides.map(expandLegacyGuide);

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

export async function getGuidesAsync(): Promise<Guide[]> {
  if (!wordpressEnabled) return guides;
  const remote = await fetchWordPressGuides();
  if (!remote.length) return guides;
  // This curated release has reviewed editorial pages independent of CMS sync.
  // Keep remote articles authoritative for matching slugs and retain only the
  // explicit new release guides when they are absent from the CMS.
  const editorialRelease = new Set(["huggie-vs-hoop-earrings", "earrings-for-office-and-evenings", "choosing-the-right-tote-size", ...morningGuides.map(guide => guide.slug), ...Object.keys(legacyGuideMeta)]);
  const remoteSlugs = new Set(remote.map(guide => guide.slug));
  return [
    ...guides.filter(guide => editorialRelease.has(guide.slug) && !remoteSlugs.has(guide.slug)),
    ...remote.map(guide => Object.hasOwn(legacyGuideMeta,guide.slug) ? expandLegacyGuide(guide) : guide.slug === "choosing-the-right-tote-size" && guide.title === "Choosing the Right Canvas Carry Volume" ? { ...getGuide(guide.slug)!, publishedAt: guide.publishedAt } : preferReviewedGuide(guide, getGuide(guide.slug))),
  ];
}
