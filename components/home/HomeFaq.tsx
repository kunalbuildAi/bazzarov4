export interface HomeFaqItem {
  q: string;
  a: string;
}

/** Single source for the visible FAQ and the FAQPage schema on the homepage. */
export const HOME_FAQ: HomeFaqItem[] = [
  {
    q: "What is the jewellery made of?",
    a: "Surgical-grade 316L stainless steel with a gold-tone finish. It is nickel-free, lead-free and hypoallergenic, so it suits sensitive ears.",
  },
  {
    q: "Can I wear it in the shower or at the gym?",
    a: "Yes. The steel is waterproof and sweatproof, so water, sweat and everyday lotions will not corrode or tarnish it.",
  },
  {
    q: "Will it turn my skin green?",
    a: "No. Green marks come from copper and brass alloys reacting with sweat. BAZZARO jewellery is solid stainless steel with no copper or brass.",
  },
  {
    q: "What are the printed canvas totes made of, and what size are they?",
    a: "18oz organic cotton canvas, screen-printed, at 38 × 40 cm, priced at ₹600. Other totes in the range are listed with their own size and price.",
  },
  {
    q: "How much is delivery and how long does it take?",
    a: "Delivery is free across India on orders above ₹999 and ₹99 below that. Orders ship insured by Blue Dart or Delhivery and reach the metros in 2–4 business days.",
  },
  {
    q: "How do exchanges work?",
    a: "Email concierge@bazzaro.in with your order number and we will arrange a courier pickup. The full policy is on the Shipping & Returns page.",
  },
];

export function HomeFaq() {
  return (
    <section aria-labelledby="faq-title" className="w-full bg-canvas text-ink">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-12 pt-6 pb-16 md:pb-24">
        <h2 id="faq-title" className="display text-[clamp(2.2rem,5vw,4rem)]">
          FAQs
        </h2>

        <div className="mt-6 border-t border-line">
          {HOME_FAQ.map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-sans text-[15px] sm:text-base font-medium [&::-webkit-details-marker]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                {item.q}
                <span
                  aria-hidden="true"
                  className="text-lg leading-none text-muted transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-5 pr-10 font-sans text-sm leading-relaxed text-muted max-w-[62ch]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
