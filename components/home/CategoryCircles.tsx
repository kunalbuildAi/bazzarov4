import Image from "next/image";
import Link from "next/link";

const ITEMS = [
  { label: "Hoops", href: "/category/jewellery/hoop-earrings/", img: "/images/circles/hoops.webp" },
  { label: "Drops", href: "/category/jewellery/drop-earrings/", img: "/images/circles/drops.webp" },
  { label: "Huggies", href: "/category/jewellery/huggie-earrings/", img: "/images/circles/huggies.webp" },
  { label: "All earrings", href: "/category/jewellery/earrings/", img: "/images/circles/earrings.webp" },
  { label: "Graphic totes", href: "/category/graphic-prints/", img: "/images/circles/graphic-totes.webp" },
  { label: "Botanical totes", href: "/category/botanical-floral/", img: "/images/circles/botanical-totes.webp" },
  { label: "Archival tote", href: "/product/archival-everyday-tote/", img: "/images/circles/archival-tote.webp" },
  { label: "Gift sets", href: "/corporate-gifting/", img: "/images/circles/gifting.webp" },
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
              <span className="relative block size-[84px] overflow-hidden rounded-full bg-sand ring-2 ring-line transition-[box-shadow] duration-200 group-hover:ring-brand group-focus-visible:ring-brand sm:size-[116px]">
                <Image
                  src={item.img}
                  alt=""
                  fill
                  sizes="116px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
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
