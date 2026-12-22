import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

/** A single editorial campaign for desktop and mobile. */
export function CampaignHero({ fromPrice }: { fromPrice: number }) {
  return (
    <section aria-labelledby="hero-title" className="w-full overflow-hidden bg-sand text-ink">
      <div className="grid w-full md:min-h-[570px] md:grid-cols-[0.92fr_1.08fr] lg:min-h-[650px]">
        <div className="order-2 flex flex-col justify-center px-6 py-12 sm:px-10 md:order-1 md:py-16 lg:px-16 min-[1720px]:pl-[calc(50vw-860px+4rem)]">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-cocoa">
            The everyday jewellery edit
          </p>
          <h1 id="hero-title" className="font-serif mt-5 text-[clamp(3.5rem,6.1vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.045em]">
            Make every day<br />an occasion.
          </h1>
          <p className="mt-6 max-w-[38ch] font-sans text-base leading-relaxed text-muted sm:text-lg">
            Sculptural gold-tone earrings in 316L stainless steel. From your first coffee to your last plans.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/category/jewellery/earrings/" className="inline-flex min-h-12 items-center justify-center rounded-brand bg-ink px-7 py-3.5 font-sans text-[13px] font-semibold text-white transition-colors hover:bg-brand-cocoa focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              Explore earrings →
            </Link>
            <Link href="/category/canvas/" className="inline-flex min-h-11 items-center text-[13px] font-semibold underline decoration-1 underline-offset-4 hover:text-brand-cocoa">
              Discover canvas carry
            </Link>
          </div>
          {Number.isFinite(fromPrice) && <p className="mt-6 font-sans text-sm text-muted">Earrings from <strong className="font-semibold text-ink">{formatPrice(fromPrice)}</strong></p>}
        </div>
        <div className="relative order-1 min-h-[48svh] max-md:max-h-[540px] md:order-2 md:min-h-0">
          <Image src="/images/hero_model_1200.webp" alt="Model wearing sculptural gold-tone jewellery" fill priority sizes="(max-width: 768px) 100vw, 54vw" className="object-cover object-[51%_38%]" />
        </div>
      </div>
    </section>
  );
}
