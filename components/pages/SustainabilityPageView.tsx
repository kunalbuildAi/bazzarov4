import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArrowUpRight } from "lucide-react";

const care = [
  { title: "Know your materials", copy: "Check the material, dimensions and finish on each product listing. If you have a known metal sensitivity, ask about the specific piece before buying." },
  { title: "Care for the finish", copy: "Wipe jewellery with a soft cloth after wear. Avoid abrasive cleaners, pool chemicals and direct contact with perfume; dry thoroughly after moisture exposure." },
  { title: "Care for canvas", copy: "Spot-clean canvas with a mild soap and a cool damp cloth. Test a hidden area, avoid bleach, and allow the bag to air dry." },
  { title: "Choose with intention", copy: "Consider the size, shape and purpose of a piece before buying. Looking after your accessories can help keep them in your everyday rotation for longer." },
];

export function SustainabilityPageView() {
  return <div className="bg-canvas min-h-screen text-ink">
    <section className="border-b border-line bg-surface/40 pt-10 pb-16 md:pt-16 md:pb-24">
      <Container><Breadcrumbs items={[{ label: "Material & Care" }]} />
        <div className="mt-8 grid md:grid-cols-2 gap-10 items-center">
          <div><span className="micro-label text-cocoa">MATERIALS &amp; CARE</span>
            <h1 className="font-serif text-4xl sm:text-6xl mt-5 leading-tight">Made part of your everyday.</h1>
            <p className="mt-6 text-lg text-ink/75 leading-relaxed">Thoughtful design begins with choosing a piece that fits your life, then caring for it properly. Explore practical material and maintenance guidance for jewellery and canvas carry.</p>
          </div>
          <div className="relative aspect-[4/5] rounded-brand overflow-hidden bg-surface"><Image src="/images/hero_model_2k.jpg" alt="BAZZARO jewellery styled with everyday clothing" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" /></div>
        </div>
      </Container>
    </section>
    <section className="py-16 md:py-24"><Container>
      <h2 className="font-serif text-3xl sm:text-5xl mb-8">Four simple care principles.</h2>
      <div className="grid sm:grid-cols-2 gap-4">{care.map((item)=><article key={item.title} className="border border-line p-7 bg-surface"><h3 className="font-serif text-2xl">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-ink/75">{item.copy}</p></article>)}</div>
      <p className="mt-10 max-w-2xl text-sm leading-relaxed text-ink/75">For specific product and packaging information, review the listing or contact us. Please contact us before purchase if you need a particular material specification or certification.</p>
      <Link href="/guides/" className="mt-6 inline-flex items-center gap-3 bg-espresso px-6 py-3 text-ivory rounded-brand text-sm">Explore care guides <ArrowUpRight size={14}/></Link>
    </Container></section>
  </div>;
}
