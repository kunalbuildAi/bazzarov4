import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about orders, shipping, returns and materials at BAZZARO.",
};

const faqs = [
  {
    category: "Orders",
    items: [
      {
        question: "How long does shipping take?",
        answer:
          "Standard shipping takes 3–5 business days within the US and 5–10 business days internationally. Express shipping is available at checkout for 1–2 business day delivery domestically.",
      },
      {
        question: "Can I edit or cancel my order after placing it?",
        answer:
          "Orders can be edited or cancelled within 30 minutes of placement — reach us via the contact page and we'll do our best. Once the order has shipped it's no longer editable but you can return on arrival under our standard policy.",
      },
      {
        question: "Will I be charged sales tax or VAT?",
        answer:
          "Yes — sales tax is calculated at checkout based on your shipping address and the destination country's rules. International orders are typically DDU (duties unpaid); EU and UK orders ship DDP with VAT included.",
      },
    ],
  },
  {
    category: "Shipping",
    items: [
      {
        question: "Do you ship internationally?",
        answer:
          "Yes, we ship to over 40 countries. Duties and taxes are calculated at checkout so there are no surprise charges on delivery.",
      },
      {
        question: "What does shipping cost?",
        answer:
          "Standard shipping is free over ₹2,999 across India. Below that threshold it's ₹149. Express delivery is available at checkout.",
      },
      {
        question: "Can I change my shipping address after ordering?",
        answer:
          "Within 30 minutes of placement, yes — contact us. After that, we cannot redirect shipments in transit; the carrier will return-to-sender and we'll reship to the corrected address.",
      },
    ],
  },
  {
    category: "Returns & exchanges",
    items: [
      {
        question: "What is your returns policy?",
        answer:
          "Unused totes with tags attached can be returned within 30 days of delivery for a full refund or exchange. Returns are 100% complimentary.",
      },

      {
        question: "Can I return an online order in store?",
        answer:
          "Yes — bring your order confirmation email and the tote with tags attached to any BAZZARO store. Check our locations page for store hours.",
      },
      {
        question: "What if my tote arrives damaged?",
        answer:
          "Email a photo to hello@bazzaro.com within 7 days of delivery and we'll arrange a free replacement or refund. Faulty items are exempt from the standard returns window.",
      },
    ],
  },
  {
    category: "Materials & care",
    items: [
      {
        question: "What material are BAZZARO Studio totes made from?",
        answer:
          "All BAZZARO Studio totes are crafted from 100% heavyweight cotton canvas (16oz duck canvas). They feature heavy-duty reinforced box-X cross-stitching, wide shoulder drop handles, and fade-resistant screenprinted artwork.",
      },
      {
        question: "Why is every tote bag priced at ₹600?",
        answer:
          "We manufacture and print in small batches directly in our studio and ship straight to you. By removing retail intermediaries and boutique luxury markups, we offer premium quality totes (compare at ₹1,200) for a transparent ₹600 flat price.",
      },
      {
        question: "How do I wash and care for my canvas art tote?",
        answer:
          "Turn the tote inside out before washing to safeguard the screenprinted studio artwork. Gentle hand wash or machine wash cold with mild eco-detergent. Hang or lay flat to air dry. Never tumble dry.",
      },
      {
        question: "Are the inks and materials eco-friendly?",
        answer:
          "Yes. Our canvas is 100% natural biodegradable cotton, and all screenprints are made using non-toxic water-based pigments. We pack every order in zero-plastic recyclable packaging.",
      },
    ],
  },
  {
    category: "Account & orders",
    items: [
      {
        question: "Do I need an account to order?",
        answer:
          "No — guest checkout is supported. Creating an account lets you see order history, save addresses, and sync your wishlist across devices.",
      },
      {
        question: "How do I track an order?",
        answer:
          "Once your order ships you'll get an email with a tracking number. You can also see status updates in your account under Orders.",
      },
      {
        question: "I never received my confirmation email. What now?",
        answer:
          "Check spam first. If it's not there after 15 minutes, contact us with the email address used at checkout — we'll resend.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <Container className="py-10 md:py-16 max-w-[800px]">
      <Breadcrumbs items={[{ label: "FAQ" }]} />
      <SectionHeading
        eyebrow="Support"
        title="Frequently Asked Questions"
        description="Can't find what you're looking for? Get in touch with us directly."
        className="mt-6 mb-10"
      />

      {faqs.map((group) => (
        <section key={group.category} className="mb-12 last:mb-0">
          <h2 className="font-display text-xl mb-4">{group.category}</h2>
          <div className="divide-y divide-line border-t border-line">
            {group.items.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-[15px]">{faq.question}</span>
                  <span className="text-ink/60 group-open:rotate-45 transition-transform text-xl leading-none">
                    +
                  </span>
                </summary>
                <p className="text-sm text-ink/60 mt-3 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
    </Container>
  );
}
