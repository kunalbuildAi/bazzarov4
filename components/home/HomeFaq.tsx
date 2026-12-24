export interface HomeFaqItem {
  q: string;
  a: string;
}

/** Single source for the visible FAQ and the FAQPage schema on the homepage. */
export const HOME_FAQ: HomeFaqItem[] = [
  {
    q: "What is the jewellery made of?",
    a: "316L stainless steel with a gold-tone finish. If you have a metal sensitivity, check the material details before purchasing.",
  },
  {
    q: "How do I care for gold-tone stainless steel earrings?",
    a: "Wipe with a soft cloth after wearing, store dry and remove before swimming or applying cosmetics. No finish is immune to wear.",
  },
  {
    q: "Are stainless steel earrings suitable for sensitive ears?",
    a: "Skin reactions vary. Stainless steel can contain nickel; check the individual product material and avoid jewellery that causes irritation.",
  },
  {
    q: "How much do BAZZARO canvas tote bags cost?",
    a: "See each canvas tote bag listing for its current item price and dimensions.",
  },
  {
    q: "How much is delivery and how long does it take?",
    a: "Standard delivery is free across India for orders above ₹999 and ₹99 for orders of ₹999 or less. See Shipping & Returns for delivery details. Online ordering is temporarily paused.",
  },
  {
    q: "How do exchanges work?",
    a: "Eligible items can be exchanged or returned for store credit within 7 days. Contact concierge@bazzaro.in with your order number and see Shipping & Returns for the full policy.",
  },
];

export function homeFaqWithTotePrice(answer: string): HomeFaqItem[] {
  return HOME_FAQ.map(item => item.q === "How much do BAZZARO canvas tote bags cost?" ? { ...item, a: answer } : item);
}

export function HomeFaq({ items = HOME_FAQ }: { items?: HomeFaqItem[] }) {
  return (
    <section aria-labelledby="faq-title" className="w-full bg-canvas text-ink">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-12 pt-6 pb-16 md:pb-24">
        <h2 id="faq-title" className="display text-[clamp(2.2rem,5vw,4rem)]">
          FAQs
        </h2>

        <div className="mt-6 border-t border-line">
          {items.map((item) => (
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
