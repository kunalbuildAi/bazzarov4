import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/motion/Reveal";
import { guides } from "@/lib/data/guides";

export const metadata: Metadata = {
  title: "Guides & Stories",
  description:
    "Styling advice, fabric care and product guides from the BAZZARO journal.",
};

export default function GuidesPage() {
  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Guides" }]} />
      <SectionHeading
        eyebrow="Journal"
        title="Guides & Stories"
        description="Styling advice, fabric care and the occasional opinion."
        className="mt-6 mb-10"
      />

      <div className="grid md:grid-cols-3 gap-x-8 gap-y-12">
        {guides.map((guide, i) => (
          <Reveal key={guide.slug} delay={(i % 3) * 80}>
            <Link href={`/guide/${guide.slug}/`} className="group block">
              <PlaceholderImage
                label={guide.title}
                tone={i % 2 === 0 ? "cream" : "black"}
                aspect="landscape"
                className="transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="text-[11px] uppercase tracking-widest-plus text-ink/70 mt-4 block">
                {guide.category}
              </span>
              <h2 className="font-display text-xl mt-2 group-hover:text-red transition-colors">
                {guide.title}
              </h2>
              <p className="text-sm text-ink/60 mt-2">{guide.excerpt}</p>
              <span className="text-[11px] text-ink/60 mt-3 block">{guide.readTime}</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
