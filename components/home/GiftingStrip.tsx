import { releasedPhoto } from "@/lib/productPhotos";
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
          <div className="grid h-full grid-cols-2 gap-px bg-line">
            {["fleur-baroque-pearl-drops", "garden-bloom-tote"].map(slug => {
              const photo = releasedPhoto(slug);
              return photo ? <img key={slug} src={photo.primary} alt={photo.alt} width="1120" height="1493" className="h-full max-h-[520px] w-full bg-white object-contain" loading="lazy" /> : null;
            })}
          </div>
          <span className="absolute bottom-3 left-3 bg-white/90 rounded px-2 py-1 text-[10px] text-muted">AI-assisted studio views; packaging on enquiry</span>
        </div>
        <div className="px-4 sm:px-6 lg:px-14 py-12 md:py-16 flex flex-col justify-center">
          <h2 id="gifting-title" className="display mt-3 text-[clamp(2.2rem,5vw,4.25rem)]">
            Corporate<br />
            <span className="text-brand-caramel">gifting.</span>
          </h2>
          <p className="mt-5 font-sans text-sm sm:text-base leading-relaxed text-canvas/80 max-w-[46ch]">
            Explore jewellery and canvas tote bag gift ideas for corporate occasions, weddings and festivals. Contact us about quantities, packaging and delivery.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/corporate-gifting/"
              className="inline-flex items-center justify-center rounded-brand bg-brand px-7 py-3.5 font-sans text-[13px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-brand-cocoa"
            >
              Explore corporate gifting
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
