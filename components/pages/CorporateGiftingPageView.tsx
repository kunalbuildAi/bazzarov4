"use client";

import { useState, type FormEvent } from "react";

const CONTACT = "concierge@bazzaro.in";
const OPTIONS = [
  { value: "earrings", name: "Earrings", description: "Gold-tone stainless steel hoops and drop earrings. Choose a style from the current collection.", image: "/images/products/croissant-dome-hoops-2.jpg", alt: "Gold-tone Croissant Dôme hoop earrings on linen", width: 1376, height: 768, href: "/category/jewellery/", link: "Explore earrings" },
  { value: "totes", name: "Canvas totes", description: "Printed canvas bags for everyday use. Explore the designs available in the current collection.", image: "/images/products/garden-bloom-tote-4.jpg", alt: "Garden Bloom printed canvas tote", width: 667, height: 1000, href: "/category/canvas/", link: "Explore totes" },
] as const;

const FAQS = [
  { q: "Can I request luxury corporate gifts or a bespoke gift hamper?", a: "Our corporate gifting enquiry starts with BAZZARO gold-tone earrings and illustrated canvas totes. Tell us the occasion, approximate quantity, budget per gift and delivery deadline. Any extra items, customised packaging or hamper assembly must be confirmed in writing before an order; we do not list a fixed ready-made hamper here." },
  { q: "Can I choose different products for my team?", a: "Tell us which designs you like and how many gifts you need. We can confirm availability and discuss the best combination with you." },
  { q: "How much will my order cost?", a: "Pricing depends on the product selection, quantity, packaging and delivery requirements. Share your budget per person so we can discuss a suitable quote." },
  { q: "Can I add my company name or a gift note?", a: "Include the branding or gift-note requirements in your enquiry. We will confirm which options are available before you approve a quote." },
  { q: "Can you deliver to multiple addresses?", a: "Share the destination cities and required date initially. Delivery options, costs and timing will be confirmed with the quote. Please do not include recipients’ personal addresses in your initial enquiry." },
  { q: "What about samples, minimum quantities and invoices?", a: "Ask about a sample, the minimum order quantity or invoice requirements when you send your brief. We will confirm what is available for your order." },
];

const inputClass = "block w-full min-h-12 px-4 py-3 border border-line bg-white text-ink text-sm rounded-brand focus-visible:outline-2 focus-visible:outline-brand-cocoa";
const labelClass = "block text-sm font-medium mb-2";

export function buildGiftingEnquiry(data: Record<string, string>) {
  const fields = [
    ["Name", data.name],
    ["Company", data.company],
    ["Work email", data.email],
    ["Gifts", data.gift],
    ["Quantity", data.quantity],
    ["Budget per gift (INR)", data.budget],
    ["Delivery date", data.date],
    ["Destination cities", data.cities],
    ["Notes", data.notes],
  ];
  const body = "Hello BAZZARO,\n\nI'd like to enquire about corporate gifting.\n\n" +
    fields.map(([key, value]) => key + ": " + (value?.trim() || "Not specified")).join("\n") +
    "\n\nPlease let me know the available options, pricing and delivery timeline.\n\nThank you.";
  return { body, url: "mailto:" + CONTACT + "?subject=" + encodeURIComponent("Corporate gifting enquiry") + "&body=" + encodeURIComponent(body) };
}

export function CorporateGiftingPageView() {
  const [gift, setGift] = useState("Not sure yet");
  const [draft, setDraft] = useState<{ body: string; url: string } | null>(null);
  const [copied, setCopied] = useState(false);

  function prepareEnquiry(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = Object.fromEntries(Array.from(new FormData(e.currentTarget), ([key, value]) => [key, String(value)]));
    const next = buildGiftingEnquiry(values);
    setDraft(next);
    setCopied(false);
  }

  return (
    <div className="w-full bg-surface text-ink">
      <section className="bg-canvas border-b border-line">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-[1fr_0.86fr] items-stretch">
          <div className="px-6 py-14 sm:px-12 sm:py-20 lg:px-20 lg:py-24 flex flex-col justify-center items-start">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-cocoa">BAZZARO for businesses</p>
            <h1 className="mt-5 text-[clamp(2.65rem,5vw,5rem)] font-medium tracking-[-0.055em] leading-[1.02] max-w-[13ch]">Corporate gifts for teams and clients.</h1>
            <p className="mt-6 max-w-md text-base sm:text-lg leading-relaxed text-muted">
              Choose from our gold-tone earrings and printed canvas totes for employee gifts, client thank-yous and celebrations. Request a tailored gifting quote, with available products, packaging and delivery terms confirmed before ordering.
            </p>
            <a href="#quote-builder" className="mt-8 inline-flex min-h-12 items-center justify-center bg-ink px-7 py-4 text-sm font-semibold text-white hover:bg-brand-cocoa transition-colors">
              Request a quote <svg aria-hidden="true" className="ml-4" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
            </a>
            <a href="#gift-sets" className="mt-5 text-sm font-medium underline underline-offset-4 decoration-brand-caramel">Explore gift ideas</a>
          </div>
          <figure className="min-w-0 relative bg-sand m-0">
            <img src="/images/products/croissant-dome-hoops-4.jpg" alt="Croissant Dôme earrings on a BAZZARO product card held in a hand" width="896" height="1200" className="block w-full h-full max-h-[620px] aspect-[4/4] lg:aspect-auto object-cover object-center" fetchPriority="high" />
            <figcaption className="absolute bottom-0 left-0 bg-white/95 px-4 py-3 text-xs text-ink">From our earrings collection</figcaption>
          </figure>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 sm:px-10 py-14 sm:py-20" id="gift-sets">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 pb-7 border-b border-line">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-brand-cocoa">Gift ideas</p>
            <h2 className="mt-2 text-3xl sm:text-4xl tracking-tight font-medium">Shop the collections.</h2>
          </div>
          <p className="text-sm text-muted leading-relaxed max-w-sm">Browse the designs below. Available quantities, packaging and final prices are confirmed in your quote.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 mt-8">
          {OPTIONS.map(option => (
            <article key={option.value} className="min-w-0">
              <a href={option.href} aria-label={option.link} className="block overflow-hidden bg-sand">
                <img src={option.image} alt={option.alt} width={option.width} height={option.height} loading="lazy" className="block w-full aspect-[4/5] object-cover object-center transition-transform duration-500 hover:scale-[1.025]" />
              </a>
              <div className="pt-5 flex flex-col gap-3">
                <h3 className="text-2xl font-medium tracking-tight">{option.name}</h3>
                <p className="text-sm sm:text-base leading-relaxed text-muted">{option.description}</p>
                <div className="flex flex-wrap gap-5 items-center mt-1">
                  <a href={option.href} className="text-sm font-semibold underline underline-offset-4">{option.link}</a>
                  <a href="#quote-builder" onClick={() => { setGift(option.name); setDraft(null); }} className="text-sm font-semibold text-brand-cocoa hover:underline">Enquire about {option.name.toLowerCase()}</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-canvas border-y border-line" aria-labelledby="occasions-title">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-12 grid lg:grid-cols-[1fr_2fr] gap-8">
          <div>
            <h2 id="occasions-title" className="text-2xl sm:text-3xl tracking-tight font-medium">Who are you gifting?</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">Start with the occasion, and we’ll discuss options that fit your budget.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              ["Team appreciation", "Joining kits, work anniversaries and employee recognition."],
              ["Client gifts", "A thank-you after a launch, project or partnership."],
              ["Festive gifting", "Diwali, year-end celebrations and special events."],
            ].map(([title, description]) => (
              <div key={title} className="border-t border-line pt-4">
                <h3 className="font-semibold text-base">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 sm:px-10 py-14 sm:py-20 grid lg:grid-cols-[0.75fr_1.25fr] gap-10 lg:gap-16 scroll-mt-24" id="quote-builder">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-brand-cocoa">Let’s talk</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-medium tracking-tight leading-[1.06]">Request a corporate quote.</h2>
          <p className="mt-5 text-muted leading-relaxed">Share your brief to discuss product availability, volume pricing and delivery. No order or payment is placed by making an enquiry.</p>
          <p className="mt-8 text-sm font-semibold">Prefer to email us directly?</p>
          <a href={"mailto:" + CONTACT} className="mt-2 inline-block text-sm underline underline-offset-4 break-all">{CONTACT}</a>
        </div>
        <form onSubmit={prepareEnquiry} onChange={() => { setDraft(null); setCopied(false); }} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div><label htmlFor="g-name" className={labelClass}>Your name *</label><input className={inputClass} id="g-name" name="name" required autoComplete="name" maxLength={120} /></div>
            <div><label htmlFor="g-company" className={labelClass}>Company *</label><input className={inputClass} id="g-company" name="company" required autoComplete="organization" maxLength={120} /></div>
          </div>
          <div><label htmlFor="g-email" className={labelClass}>Work email *</label><input className={inputClass} type="email" id="g-email" name="email" required autoComplete="email" maxLength={180} /></div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div><label htmlFor="g-gift" className={labelClass}>Gift preference</label><select className={inputClass} id="g-gift" name="gift" value={gift} onChange={e => setGift(e.target.value)}><option>Not sure yet</option><option>Earrings</option><option>Canvas totes</option><option>Both collections</option></select></div>
            <div><label htmlFor="g-quantity" className={labelClass}>Approximate quantity *</label><input className={inputClass} id="g-quantity" type="number" min="1" max="100000" step="1" name="quantity" required placeholder="e.g. 50" /></div>
            <div><label htmlFor="g-budget" className={labelClass}>Budget per gift (₹)</label><input className={inputClass} id="g-budget" type="number" min="0" max="1000000" name="budget" placeholder="e.g. 1500" /></div>
            <div><label htmlFor="g-date" className={labelClass}>Required by</label><input className={inputClass} id="g-date" type="date" name="date" /></div>
          </div>
          <div><label htmlFor="g-cities" className={labelClass}>Destination cities</label><input className={inputClass} id="g-cities" name="cities" placeholder="e.g. Delhi, Mumbai" maxLength={200} /></div>
          <div><label htmlFor="g-notes" className={labelClass}>Anything else?</label><textarea className={inputClass} id="g-notes" name="notes" rows={3} placeholder="Occasion, preferred designs or packaging requirements" maxLength={750} /></div>
          <button type="submit" className="min-h-12 w-full sm:w-auto bg-ink text-white hover:bg-brand-cocoa px-7 py-3 text-sm font-semibold">Prepare enquiry email</button>
          <p className="text-xs text-muted leading-relaxed">This prepares an email for you to review and send. Your details are not submitted to a server by this form.</p>
          {draft && <div className="bg-canvas border border-line p-5 space-y-3" role="status">
            <p className="font-semibold text-sm">Your email is ready to review.</p>
            <p className="text-sm text-muted">Open it in your mail app and send it to {CONTACT}. Nothing has been sent yet.</p>
            <textarea aria-label="Prepared enquiry" readOnly value={draft.body} rows={6} className={inputClass} />
            <div className="flex flex-wrap gap-4">
              <a className="text-sm font-semibold underline underline-offset-4" href={draft.url}>Open email draft</a>
              <button type="button" className="text-sm font-semibold underline underline-offset-4" onClick={async () => { try { await navigator.clipboard.writeText(draft.body); setCopied(true); } catch { setCopied(false); } }}>{copied ? "Copied" : "Copy message"}</button>
            </div>
          </div>}
        </form>
      </section>

      <section className="border-t border-line bg-canvas">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 py-14 sm:py-20">
          <h2 className="text-3xl font-medium tracking-tight mb-6">Before you order</h2>
          <div className="divide-y divide-line border-y border-line">
            {FAQS.map(({ q, a }) => (
              <details className="group py-5" key={q}>
                <summary className="font-medium text-sm sm:text-base cursor-pointer flex justify-between gap-4 list-none">{q}<span aria-hidden="true" className="group-open:rotate-45 text-xl leading-none transition-transform">+</span></summary>
                <p className="mt-3 text-sm text-muted leading-relaxed max-w-2xl">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
