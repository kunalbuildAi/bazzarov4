import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

/** Campaign banner: one loud line, one proof line, two ways in. */
export function CampaignHero({ fromPrice }: { fromPrice: number }) {
  return (
    <section aria-labelledby="hero-title" className="w-full overflow-hidden bg-sand text-ink">
      <div className="grid w-full md:min-h-[560px] md:grid-cols-[1.1fr_1fr] lg:min-h-[620px]">
        <div className="order-2 flex flex-col justify-center px-4 py-10 sm:px-6 md:order-1 md:py-16 lg:px-12 min-[1720px]:pl-[calc(50vw-860px+3rem)]">
          <p className="flex items-center gap-3 font-sans text-[11px] font-bold uppercase tracking-[0.14em] sm:text-xs">
            <span aria-hidden="true" className="h-px w-8 bg-ink" />
            Waterproof 316L stainless steel
            <span aria-hidden="true" className="h-px w-8 bg-ink" />
          </p>

          <div
            role="heading"
            aria-level={1}
            id="hero-title"
            className="display mt-5 text-[clamp(3rem,8vw,7.25rem)]"
          >
            Shower.
            <br />
            Gym.
            <br />
            <span className="text-brand">Repeat.</span>
          </div>

          <p className="mt-6 max-w-[38ch] font-sans text-base leading-relaxed sm:text-lg">
            Gold-tone earrings that stay on through all of it. No tarnish, no green skin.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/category/jewellery/earrings/"
              className="inline-flex items-center justify-center rounded-brand bg-brand px-7 py-3.5 font-sans text-[13px] font-bold uppercase tracking-[0.06em] text-white transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Shop earrings
            </Link>
            <Link
              href="/category/canvas/"
              className="inline-flex items-center justify-center rounded-brand border-2 border-ink px-7 py-3 font-sans text-[13px] font-bold uppercase tracking-[0.06em] transition-colors hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Shop totes
            </Link>
          </div>

          <p className="mt-6 font-sans text-sm text-muted">
            Earrings from <strong className="font-bold text-ink">{formatPrice(fromPrice)}</strong>
          </p>
        </div>

        <div className="relative order-1 min-h-[52svh] md:order-2 md:min-h-0">
          <Image
            src="/images/hero_model_1200.webp"
            alt="Model wearing a sculptural gold-tone stainless steel earring and ring"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 48vw"
            className="object-cover object-[45%_30%]"
          />
        </div>
      </div>
    </section>
  );
}
