import Link from "next/link";
import { getCategoriesAsync } from "@/lib/data/categories";
import { Container } from "@/components/layout/Container";
import { NewsletterSection } from "@/components/layout/NewsletterSection";
import { Reveal } from "@/components/motion/Reveal";
import { Logo } from "@/components/ui/Logo";

export async function Footer() {
  const categories = await getCategoriesAsync();
  const footerColumns = [
    {
      heading: "Shop",
      links: [
        { label: "Shop All", href: "/shop/" },
        { label: "Categories", href: "/categories/" },
        { label: "Brands", href: "/brands/" },
        { label: "Collections", href: "/collections/" },
        { label: "New In", href: "/collection/new-in/" },
      ],
    },
    {
      heading: "Categories",
      links: categories.map((c) => ({
        label: c.name,
        href: `/category/${c.slug}/`,
      })),
    },
    {
      heading: "Company",
      links: [
        { label: "About", href: "/about/" },
        { label: "Guides", href: "/guides/" },
        { label: "Store Locations", href: "/locations/" },
        { label: "FAQ", href: "/faq/" },
        { label: "Contact", href: "/contact/" },
      ],
    },
  ];

  return (
    <footer className="mt-24 pb-12 md:pb-16">
      <Container>
        <div className="border border-ink/15 rounded-brand overflow-hidden">
          <Reveal>
            <NewsletterSection />
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-8 p-8 md:p-12 border-b border-ink/15">
            <div className="col-span-2 md:col-span-2">
              <div className="flex items-center gap-2.5">
                <Logo variant="mark" size="sm" />
                <span className="font-display text-2xl tracking-tight">BAZZARO</span>
              </div>
              <p className="mt-2 text-xs text-ink/60">
                100% heavyweight cotton canvas art-print totes. Every tote ₹600 flat with pan-India dispatch.
              </p>
              <div className="mt-4 space-y-1.5 text-sm text-ink/70">
                <p>
                  <a href="mailto:hello@bazzaro.com" className="hover:text-red transition-colors">
                    hello@bazzaro.com
                  </a>
                </p>
              </div>
            </div>

            {footerColumns.map((col) => (
              <div key={col.heading}>
                <h3 className="text-[11px] uppercase tracking-widest-plus text-ink/60 mb-4">
                  {col.heading}
                </h3>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-ink/70 hover:text-red transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between p-6 md:px-12 md:py-6 text-[11px] text-ink/60">
            <span>© {new Date().getFullYear()} BAZZARO. All rights reserved.</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
