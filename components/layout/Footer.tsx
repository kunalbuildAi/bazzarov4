"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const COLUMNS: Array<{ heading: string; links: Array<{ label: string; href: string }> }> = [
  {
    heading: "Shop",
    links: [
      { label: "All products", href: "/shop/" },
      { label: "Earrings", href: "/category/jewellery/earrings/" },
      { label: "Hoops", href: "/search/?q=hoops" },
      { label: "Drops", href: "/search/?q=drops" },
      { label: "Canvas totes", href: "/category/canvas/" },
      { label: "Best sellers", href: "/collection/best-sellers/" },
      { label: "New in", href: "/collection/new-in/" },
    ],
  },
  {
    heading: "Help",
    links: [
      { label: "Delivery and exchanges", href: "/shipping/" },
      { label: "FAQs", href: "/faq/" },
      { label: "Track an order", href: "/account/orders/" },
      { label: "Contact us", href: "/contact/" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About BAZZARO", href: "/about/" },
      { label: "Corporate gifting", href: "/corporate-gifting/" },
      { label: "Guides", href: "/guides/" },
      { label: "Privacy policy", href: "/privacy/" },
      { label: "Terms of service", href: "/terms/" },
    ],
  },
];

const linkClass = "text-sm text-ink/80 hover:text-brand transition-colors";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setStatus("success");
    }
  };

  return (
    <footer id="finale" className="w-full bg-sand text-ink">
      <div className="mx-auto w-full max-w-[1720px] px-4 pb-24 pt-12 sm:px-6 md:pt-16 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr] lg:gap-16">
          <div>
            <Link href="/" aria-label="bazzaro home" className="inline-block">
              <Image
                alt="bazzaro"
                src="/images/bazzaro_logo_dark_v2.png"
                width={260}
                height={84}
                className="h-12 w-auto sm:h-14"
              />
            </Link>

            <h2 className="mt-8 font-sans text-[13px] font-extrabold uppercase tracking-[0.06em]">
              Sign up and save
            </h2>
            <p className="mt-1.5 text-sm text-muted">New drops and offers, first. Unsubscribe any time.</p>
            {status === "success" ? (
              <p className="mt-4 text-sm font-semibold text-brand" role="status">
                Thanks, you&rsquo;re on the list.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 flex max-w-md gap-2">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  className="w-full min-w-0 rounded-brand border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-brand bg-brand px-5 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-ink cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { label: "Instagram", href: "https://www.instagram.com/bazzaro_official" },
                { label: "Pinterest", href: "https://in.pinterest.com/bazzaro_atelier" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-brand border border-ink/25 px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] transition-colors hover:border-brand hover:bg-brand hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>

            <div className="mt-8 text-sm">
              <p className="font-sans text-[13px] font-extrabold uppercase tracking-[0.06em]">Contact us</p>
              <a
                href="mailto:concierge@bazzaro.in"
                className="mt-1.5 inline-block text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-brand"
              >
                concierge@bazzaro.in
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <h2 className="mb-4 font-sans text-[13px] font-extrabold uppercase tracking-[0.06em]">
                  {col.heading}
                </h2>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ink/15 pt-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} BAZZARO. All prices in INR.</span>
          <div className="flex flex-wrap items-center gap-2">
            {["UPI", "RuPay", "Visa", "Mastercard", "Netbanking", "COD"].map((m) => (
              <span key={m} className="rounded border border-ink/15 bg-surface px-2 py-1 font-bold text-ink/70">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
