import Link from "next/link";

interface Tile {
  kicker: string;
  big: string;
  foot: string;
  href?: string;
  tone: string;
}

/** Standing offers as loud tiles. Every number here is a real price or policy. */
export function OfferTiles({ earringsUnder }: { earringsUnder: number }) {
  const tiles: Tile[] = [
    {
      kicker: `${earringsUnder} earrings`,
      big: "Under ₹1,000",
      foot: "Browse earrings",
      href: earringsUnder >= 3 ? "/collection/earrings-under-1000/" : "/shop/?category=jewellery&sort=price-asc",
      tone: "bg-brand text-white",
    },
    {
      kicker: "Printed canvas totes",
      big: "₹600",
      foot: "Browse printed totes",
      href: "/category/graphic-prints/",
      tone: "bg-ink text-canvas",
    },
    {
      kicker: "Payment",
      big: "Checkout paused",
      foot: "Save items in your bag",
      tone: "bg-sand text-brand",
    },
    {
      kicker: "Free delivery",
      big: "Above ₹999",
      foot: "Delivery details",
      href: "/shipping/",
      tone: "bg-brand-tint text-ink",
    },
  ];

  return (
    <section aria-label="Offers" className="w-full bg-canvas">
      <div className="mx-auto grid max-w-[1720px] grid-cols-2 gap-2.5 px-2.5 sm:gap-4 sm:px-4 lg:grid-cols-4">
        {tiles.map((tile) => {
          const body = (
            <>
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.08em] sm:text-xs">
                {tile.kicker}
              </p>
              <p className="display mt-3 text-[clamp(2rem,4.6vw,3.75rem)]">{tile.big}</p>
              <p
                className={`mt-auto pt-5 font-sans text-xs font-bold uppercase tracking-[0.06em] sm:text-[13px] ${tile.href ? "underline decoration-2 underline-offset-4" : ""}`}
              >
                {tile.foot}
              </p>
            </>
          );
          const cls = `relative flex min-h-[180px] flex-col overflow-hidden rounded-brand p-4 sm:min-h-[240px] sm:p-6 ${tile.tone}`;
          return tile.href ? (
            <Link
              key={tile.big}
              href={tile.href}
              className={`${cls} transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`}
            >
              {body}
            </Link>
          ) : (
            <div key={tile.big} className={cls}>
              {body}
            </div>
          );
        })}
      </div>
    </section>
  );
}
