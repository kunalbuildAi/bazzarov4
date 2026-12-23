import { releasedPhoto } from "@/lib/productPhotos";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

/** A single editorial campaign for desktop and mobile. */
export function CampaignHero({ fromPrice }: { fromPrice: number }) {
  return (
    <section aria-labelledby="hero-title" className="w-full overflow-hidden bg-sand text-ink">
      <div className="grid w-full md:min-h-[570px] md:grid-cols-[0.92fr_1.08fr] lg:min-h-[650px]">
        <div className="order-1 flex flex-col justify-center px-6 py-12 sm:px-10 md:py-16 lg:px-16 min-[1720px]:pl-[calc(50vw-860px+4rem)]">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-cocoa">
            Designed for everyday style · India
          </p>
          <h1 id="hero-title" className="font-serif mt-5 text-[clamp(2.75rem,5.2vw,5.5rem)] font-medium leading-[0.92] tracking-[-0.045em]">
            Stainless steel earrings<br />&amp; canvas tote bags.
          </h1>
          <p className="mt-6 max-w-[38ch] font-sans text-base leading-relaxed text-muted sm:text-lg">
            Discover gold-tone hoops, huggies and statement drops in 316L stainless steel, alongside printed canvas tote bags for everyday carry.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/category/jewellery/earrings/" className="inline-flex min-h-12 items-center justify-center rounded-brand bg-ink px-7 py-3.5 font-sans text-[13px] font-semibold text-white transition-colors hover:bg-brand-cocoa focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              Explore stainless steel earrings →
            </Link>
            <Link href="/category/canvas/" className="inline-flex min-h-11 items-center text-[13px] font-semibold underline decoration-1 underline-offset-4 hover:text-brand-cocoa">
              Discover canvas tote bags
            </Link>
          </div>
          {Number.isFinite(fromPrice) && <p className="mt-6 font-sans text-sm text-muted">Earrings from <strong className="font-semibold text-ink">{formatPrice(fromPrice)}</strong></p>}
        </div>
        <div className="relative order-2 min-h-[250px] sm:min-h-[340px] md:min-h-0">
          <div className="grid h-full min-h-[280px] grid-cols-2 items-stretch gap-px bg-line">
            {["goccia-teardrop-hoops", "rustic-bloom-tote"].map((slug) => {
              const photo = releasedPhoto(slug);
              return photo ? <Link key={slug} href={`/product/${slug}/`} className="relative flex min-h-[280px] items-center justify-center bg-white">
                <img src={photo.primary} alt={photo.alt} width="1120" height="1493" className="h-full max-h-[650px] w-full object-contain" loading="eager" />
              </Link> : null;
            })}
          </div>
          <span className="absolute bottom-3 left-3 rounded-brand bg-white/95 px-2.5 py-1 text-[10px] text-muted">AI-assisted studio views</span>
        </div>
      </div>
    </section>
  );
}
