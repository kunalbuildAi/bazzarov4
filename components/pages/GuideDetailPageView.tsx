import { EditorialPanel } from "@/components/ui/EditorialPanel";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Clock, ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Guide } from "@/lib/types";
import { releasedPhoto } from "@/lib/productPhotos";
import { legacyGuideMeta } from "@/lib/data/legacyGuideExpansion";
import { morningJournalMeta } from "@/lib/data/journalMorning";

// Only the three reviewed pieces use this safe, limited inline format. React escapes text.
function JournalInline({ text }: { text: string }) {
  return <>{text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part,i) => {
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (m && (/^\/(?!\/)[^\s\\]*$/.test(m[2]) || /^https:\/\/[^\s\\]+$/.test(m[2]))) return <a key={i} href={m[2]} className="text-cocoa underline underline-offset-4">{m[1]}</a>;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2,-2)}</strong>;
    return <span key={i}>{m ? m[1] : part}</span>;
  })}</>;
}


interface GuideDetailPageViewProps {
  guide: Guide;
}

export function GuideDetailPageView({ guide }: GuideDetailPageViewProps) {

  const topic = guide.slug + " " + guide.category.toLowerCase();
  const relatedCategory = /stainless|jewellery|earring|casting/.test(topic) ? { url: "/category/jewellery/", label: "Explore stainless steel earrings" }
    : /canvas|tote/.test(topic) ? { url: "/category/canvas/", label: "Explore canvas tote bags" }
    : { url: "/shop/", label: "Explore the collection" };

  const relatedLinks: Record<string, { url: string; label: string }[]> = {
    "huggie-vs-hoop-earrings": [
      {url: "/category/jewellery/huggie-earrings/", label: "Compare huggie earrings"},
      {url: "/category/jewellery/hoop-earrings/", label: "Browse hoop earrings"},
      {url: "/product/riviera-ribbed-huggies/", label: "Riviera Mini Ribbed Huggies"},
      {url: "/product/aurelia-tubular-hoops/", label: "Aurelia Polished Tubular Hoops"},
    ],
    "earrings-for-office-and-evenings": [
      {url: "/category/jewellery/earrings/", label: "Browse stainless steel earrings"},
      {url: "/category/jewellery/drop-earrings/", label: "Compare drop earrings"},
      {url: "/product/quadra-hammered-studs/", label: "Quadra Hammered Molten Studs"},
      {url: "/product/lunaire-double-disc-drops/", label: "Lunaire Double Molten Disc Drops"},
    ],
    "choosing-the-right-tote-size": [
      {url: "/category/canvas/", label: "Compare printed canvas totes"},
      {url: "/category/botanical-floral/", label: "Floral tote bags"},
      {url: "/category/graphic-prints/", label: "Graphic and art-print totes"},
      {url: "/product/garden-bloom-tote/", label: "Garden Bloom Tote"},
      {url: "/product/penguin-parade-tote/", label: "Penguin Parade Tote"},
    ],
  };
  const legacy = legacyGuideMeta[guide.slug];
  const journal = morningJournalMeta[guide.slug] ?? legacy;
  const links = journal?.links ?? relatedLinks[guide.slug] ?? [relatedCategory];

  // These original catalogue views already passed the product identity review.
  // Do not use generated studio views, model simulations or extra image variants.
  const originalGuidePhotos: Record<string, {slug: string; label: string}[]> = {
    "huggie-vs-hoop-earrings": [
      {slug: "riviera-ribbed-huggies", label: "Riviera Mini Ribbed Huggies – 14 × 6 mm"},
      {slug: "aurelia-tubular-hoops", label: "Aurelia Polished Tubular Hoops – 25 mm diameter"},
    ],
    "earrings-for-office-and-evenings": [
      {slug: "quadra-hammered-studs", label: "Quadra Hammered Molten Studs – 18 × 18 mm"},
      {slug: "lunaire-double-disc-drops", label: "Lunaire Double Molten Disc Drops – 44 × 22 mm"},
    ],
    "choosing-the-right-tote-size": [
      {slug: "garden-bloom-tote", label: "Garden Bloom Tote – 38 × 40 × 14 cm"},
      {slug: "be-kind-tote", label: "Be Kind Tote – 36 × 38 × 12 cm"},
    ],
  };
  const photos = (journal ? [{slug: journal.photoSlug, label: journal.caption}, ...(legacy ? [legacy.secondPhoto] : [])] : originalGuidePhotos[guide.slug] ?? []).flatMap(item => {
    const photo = releasedPhoto(item.slug);
    return photo?.original ? [{...item, src: photo.original}] : [];
  });

  return (
    <div className="bg-canvas min-h-screen text-ink">
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container className="max-w-4xl">
          <Breadcrumbs
            items={[{ label: "Journal", href: "/guides/" }, { label: guide.title }]}
          />

          <div className="mt-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-brand bg-caramel/10 border border-caramel/25 text-cocoa micro-label mb-4">
                            <span>{guide.category}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-ink leading-[1.08]">
              {guide.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-sans tabular-nums text-cocoa pt-4 border-t border-line/60">
              <div className="flex items-center gap-1.5">
                <Clock size={12} className="text-caramel" />
                <span>{guide.readTime}</span>
              </div>
              <span>·</span>
              <span>
                Published{" "}
                {new Date(guide.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <span>·</span>
              <span>Editorial Desk</span>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-12 md:py-16 max-w-4xl">
        {journal && <p data-guide-answer className="text-base sm:text-lg text-ink/85 font-sans leading-relaxed mb-8"><JournalInline text={guide.content[0]} /></p>}
        {/* Use the reviewed original product views for comparison guides. */}
        {photos.length ? (
          <div className={journal && !legacy ? "grid grid-cols-1 gap-4 mb-12 max-w-xl mx-auto" : "grid grid-cols-2 gap-4 mb-12"} aria-label="Catalogue comparison photos">
            {photos.map(photo => (
              <figure key={photo.slug} className="m-0 overflow-hidden rounded-brand border border-line bg-surface">
                <Link href={`/product/${photo.slug}/`} className="block">
                  <div className="aspect-[3/4] bg-surface">
                    <img src={photo.src} alt={legacy ? photo.label : journal?.alt ?? photo.label} className="h-full w-full object-contain" loading={journal ? "eager" : "lazy"} decoding="async" />
                  </div>
                  <figcaption className="p-3 text-xs sm:text-sm font-medium leading-relaxed">{photo.label}</figcaption>
                </Link>
              </figure>
            ))}
          </div>
        ) : (
          <div className="relative aspect-[16/9] rounded-brand overflow-hidden border border-line shadow-card mb-12 bg-surface">
            <EditorialPanel label="BAZZARO Journal" title={guide.category} />
          </div>
        )}

        {/* Lead Excerpt */}
        {!journal && <p className="font-serif text-2xl sm:text-3xl text-ink/85 italic leading-relaxed pb-8 border-b border-line">
          “{guide.excerpt}”
        </p>}

        {/* Article Body */}
        <article data-guide-copy className="mt-8 space-y-6 text-sm sm:text-base text-ink/80 font-sans leading-relaxed">
          {(journal ? guide.content.slice(1) : guide.content).map((paragraph, i) =>
            journal ? (
              paragraph.startsWith("## ") ? <h2 key={i} className="pt-5 font-serif text-2xl sm:text-3xl leading-tight text-ink"><JournalInline text={paragraph.slice(3)} /></h2> :
              paragraph.startsWith("### ") ? <h3 key={i} className="pt-3 font-serif text-xl sm:text-2xl text-ink"><JournalInline text={paragraph.slice(4)} /></h3> :
              <p key={i}><JournalInline text={paragraph} /></p>
            ) : paragraph.startsWith("## ") && photos.length ? (
              <h2 key={i} className="pt-5 font-serif text-2xl sm:text-3xl leading-tight text-ink">{paragraph.slice(3)}</h2>
            ) : (
              <p key={i}>{paragraph}</p>
            )
          )}
        </article>

        <aside className="mt-10 rounded-brand border border-line bg-surface p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-ink">Put the guide into practice</h2>
          <p className="mt-2 text-sm text-ink/70">Compare the actual materials, dimensions and other details on each product page before buying.</p>
          <ul className="mt-4 space-y-3">{links.map(link => <li key={link.url}><Link href={link.url} className="inline-flex items-center gap-2 text-sm font-semibold text-cocoa underline underline-offset-4">{link.label}<ArrowUpRight size={14} aria-hidden="true" /></Link></li>)}</ul>
          <div className="mt-3 text-xs text-ink/70"><Link href="/shipping/" className="underline underline-offset-4">Delivery and exchange policy</Link></div>
        </aside>

        {/* Article Footer & Nav */}
        <div className="mt-16 pt-8 border-t border-line flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/guides/"
            className="inline-flex items-center gap-2 micro-label text-cocoa hover:text-espresso transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All Journal Dispatches</span>
          </Link>

          <Link
            href="/shop/"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-brand bg-espresso text-ivory text-xs uppercase tracking-widest-plus hover:bg-cocoa transition-colors"
          >
            <span>Explore Collections</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </Container>
    </div>
  );
}
