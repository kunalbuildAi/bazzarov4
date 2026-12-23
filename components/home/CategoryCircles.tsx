import Link from "next/link";
import { releasedPhoto } from "@/lib/productPhotos";

const ITEMS = [
  { label: "Hoop earrings", href: "/category/jewellery/hoop-earrings/", slug: "croissant-dome-hoops" },
  { label: "Drop earrings", href: "/category/jewellery/drop-earrings/", slug: "palma-monstera-drops" },
  { label: "Huggie earrings", href: "/category/jewellery/huggie-earrings/", slug: "riviera-ribbed-huggies" },
  { label: "Stainless steel earrings", href: "/category/jewellery/earrings/", slug: "goccia-teardrop-hoops" },
  { label: "Printed tote bags", href: "/category/graphic-prints/", slug: "be-kind-tote" },
  { label: "Floral tote bags", href: "/category/botanical-floral/", slug: "garden-bloom-tote" },
  { label: "Canvas tote bags", href: "/category/canvas/", slug: "rustic-bloom-tote" },
  { label: "Gift sets", href: "/corporate-gifting/", slug: "fleur-baroque-pearl-drops" },
];

export function CategoryCircles() {
  return (
    <section aria-labelledby="cats-title" className="w-full bg-canvas py-10 md:py-14">
      <h2
        id="cats-title"
        className="font-serif font-medium flex items-center justify-center gap-3 px-4 text-center text-[clamp(2rem,3.6vw,3.1rem)]"
      >
        Shop by category
      </h2>

      <ul className="no-scrollbar mx-auto mt-7 flex max-w-[1720px] snap-x gap-4 overflow-x-auto px-4 sm:gap-7 sm:px-6 lg:justify-center lg:px-12">
        {ITEMS.map((item) => (
          <li key={item.label} className="shrink-0 snap-start">
            <Link
              href={item.href}
              className="group flex w-[84px] flex-col items-center gap-2.5 text-center sm:w-[116px] focus-visible:outline-none"
            >
              <span className="grid place-items-center size-[72px] overflow-hidden rounded-brand border border-line bg-white transition-colors duration-200 group-hover:border-brand group-focus-visible:border-brand sm:size-[92px]">
                <img src={releasedPhoto(item.slug)?.primary} alt={releasedPhoto(item.slug)?.alt ?? item.label} width="1120" height="1493" loading="lazy" className="h-full w-full object-contain" />
              </span>
              <span className="font-sans text-[11px] font-bold uppercase leading-tight tracking-[0.04em] group-hover:text-brand sm:text-[13px]">
                {item.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
