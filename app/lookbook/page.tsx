import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ShoppableLookbook, Hotspot } from "@/components/home/ShoppableLookbook";

export const metadata: Metadata = {
  title: "Lookbook",
  description: "Shop the look — click the dots to add pieces to your bag.",
};

const SCENES: {
  label: string;
  image?: string;
  tone: "cream" | "black";
  hotspots: Hotspot[];
  caption: string;
}[] = [
  {
    label: "Botanical Morning",
    tone: "cream",
    caption:
      "Studio errands and fresh market bouquets. The Botanical Canvas Tote, Rosa Floral Tote, and Wildflower Tote.",
    hotspots: [
      { slug: "botanical-blush-tote", x: 50, y: 45, label: "Botanical Canvas Tote (₹600)" },
      { slug: "rosa-floral-tote", x: 22, y: 62, label: "Rosa Floral Tote (₹600)" },
      { slug: "wildflower-tote", x: 78, y: 70, label: "Wildflower Tote (₹600)" },
    ],
  },
  {
    label: "Studio & Campus",
    tone: "black",
    caption:
      "Carrying laptops, sketchpads, and stationery with illustrated style and zero bulk.",
    hotspots: [
      { slug: "anime-art-tote", x: 55, y: 50, label: "Anime Art Tote (₹600)" },
      { slug: "manga-scene-tote", x: 25, y: 65, label: "Manga Scene Tote (₹600)" },
      { slug: "penguin-parade-tote", x: 78, y: 60, label: "Penguin Parade Tote (₹600)" },
    ],
  },
  {
    label: "Daily Coffee & Mindful Living",
    tone: "cream",
    caption: "Heavyweight 16oz cotton canvas, reinforced straps, and positive affirmations.",
    hotspots: [
      { slug: "be-kind-tote", x: 50, y: 48, label: "Be Kind Tote (₹600)" },
      { slug: "vintage-rose-tote", x: 22, y: 70, label: "Vintage Rose Tote (₹600)" },
    ],
  },
];

export default function LookbookPage() {
  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Lookbook" }]} />
      <SectionHeading
        eyebrow="Shop the look"
        title="Lookbook"
        description="Three scenes. Click any dot to add that piece to your bag — no leaving the page."
        className="mt-6 mb-12"
      />

      <div className="space-y-16 md:space-y-24">
        {SCENES.map((scene, i) => (
          <section
            key={scene.label}
            className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${
              i % 2 === 1 ? "md:[direction:rtl]" : ""
            }`}
          >
            <div className="md:[direction:ltr]">
              <ShoppableLookbook
                image={scene.image}
                label={scene.label}
                tone={scene.tone}
                hotspots={scene.hotspots}
              />
            </div>
            <div className="md:[direction:ltr]">
              <span className="text-[11px] uppercase tracking-widest-plus text-red">
                Scene {i + 1}
              </span>
              <h2 className="font-display text-3xl md:text-4xl mt-2">{scene.label}</h2>
              <p className="text-sm text-ink/70 mt-4 leading-relaxed">{scene.caption}</p>
              <ul className="mt-6 space-y-2">
                {scene.hotspots.map((h) => (
                  <li
                    key={h.slug}
                    className="text-[12px] uppercase tracking-widest-plus text-ink/60"
                  >
                    · {h.label ?? h.slug}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </Container>
  );
}
