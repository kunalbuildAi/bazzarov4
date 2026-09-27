import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { guides, getGuide } from "@/lib/data/guides";

export function generateStaticParams() {
  return guides.map((g) => ({ topic: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topic: string }>;
}): Promise<Metadata> {
  const { topic } = await params;
  const guide = getGuide(topic);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.excerpt,
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic } = await params;
  const guide = getGuide(topic);
  if (!guide) notFound();

  return (
    <Container className="py-10 md:py-16 max-w-[900px]">
      <Breadcrumbs items={[{ label: "Guides", href: "/guides/" }, { label: guide.title }]} />

      <div className="mt-6 mb-10">
        <span className="text-[11px] uppercase tracking-widest-plus text-red">
          {guide.category}
        </span>
        <h1 className="font-display text-3xl md:text-5xl mt-3 leading-tight">
          {guide.title}
        </h1>
        <div className="text-[11px] uppercase tracking-widest-plus text-ink/70 mt-4">
          {new Date(guide.publishedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
          {" · "}
          {guide.readTime}
        </div>
      </div>

      <PlaceholderImage label={guide.title} tone="black" aspect="wide" className="mb-10" />

      <div className="space-y-6 max-w-[680px]">
        {guide.content.map((paragraph, i) => (
          <p key={i} className="text-[15px] leading-relaxed text-ink/80">
            {paragraph}
          </p>
        ))}
      </div>
    </Container>
  );
}
