import Image from "next/image";
import Link from "next/link";

/** Corporate and occasion gifting: one image, three sentences, two links. */
export function GiftingStrip() {
  return (
    <section
      id="corporate-gifting"
      aria-labelledby="gifting-title"
      className="w-full bg-canvas px-2.5 pt-10 text-ink sm:px-4 md:pt-16"
    >
      <div className="mx-auto grid w-full max-w-[1720px] overflow-hidden rounded-brand bg-ink text-canvas md:grid-cols-2">
        <div className="relative aspect-[4/3] bg-line md:aspect-auto md:min-h-[480px]">
          <Image
            src="/images/gifting_hero_1400.webp"
            alt="A BAZZARO gift box holding gold-tone earrings and a canvas pouch"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[55%_50%]"
          />
        </div>
        <div className="px-4 sm:px-6 lg:px-14 py-12 md:py-16 flex flex-col justify-center">
          <h2 id="gifting-title" className="display mt-3 text-[clamp(2.2rem,5vw,4.25rem)]">
            Gift it
            <br />
            <span className="text-brand-caramel">in bulk.</span>
          </h2>
          <p className="mt-5 font-sans text-sm sm:text-base leading-relaxed text-canvas/80 max-w-[46ch]">
            Jewellery and canvas totes packed as gift sets for corporate orders, weddings and
            festivals. Orders start at 25 sets, with a GST invoice and delivery across India.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/corporate-gifting/"
              className="inline-flex items-center justify-center rounded-brand bg-brand px-7 py-3.5 font-sans text-[13px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-brand-cocoa"
            >
              See gifting options
            </Link>
            <a
              href="mailto:concierge@bazzaro.in?subject=Corporate%20gifting%20enquiry"
              className="font-sans text-sm text-canvas underline underline-offset-4 decoration-canvas/40 hover:decoration-canvas transition-colors"
            >
              concierge@bazzaro.in
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
