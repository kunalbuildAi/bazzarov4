import Link from "next/link";
import { Truck, RefreshCcw, Wallet, Mail } from "lucide-react";

const FACTS = [
  {
    icon: Truck,
    title: "Free delivery",
    body: "On orders above ₹999. Insured, by Blue Dart or Delhivery.",
    href: "/shipping/",
    link: "Delivery times",
  },
  {
    icon: RefreshCcw,
    title: "Easy exchange",
    body: "Unworn pieces can be exchanged. We arrange the pickup.",
    href: "/shipping/",
    link: "Exchange policy",
  },
  {
    icon: Wallet,
    title: "Checkout paused",
    body: "Browse the collection and save items in your bag. Online ordering is temporarily unavailable.",
    href: "/faq/",
    link: "Payment questions",
  },
  {
    icon: Mail,
    title: "Real people",
    body: "Questions about an order or a gift? Write to concierge@bazzaro.in.",
    href: "mailto:concierge@bazzaro.in",
    link: "Email us",
  },
];

/** The four things a first-time buyer checks before paying. */
export function ServiceFacts() {
  return (
    <section aria-label="Delivery, exchanges and payment" className="w-full bg-canvas pt-10 md:pt-16">
      <ul className="mx-auto grid max-w-[1720px] grid-cols-2 gap-2.5 px-2.5 sm:gap-4 sm:px-4 lg:grid-cols-4">
        {FACTS.map(({ icon: Icon, title, body, href, link }) => (
          <li key={title} className="flex flex-col rounded-brand border border-line bg-surface p-4 sm:p-6">
            <span className="flex size-11 items-center justify-center rounded-full bg-brand-tint text-brand">
              <Icon size={20} strokeWidth={2} aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-sans text-sm font-extrabold uppercase tracking-[0.04em] sm:text-base">
              {title}
            </h3>
            <p className="mt-1.5 font-sans text-[13px] leading-relaxed text-muted sm:text-sm">{body}</p>
            <Link
              href={href}
              className="mt-auto pt-4 font-sans text-[13px] font-bold underline decoration-2 underline-offset-4 hover:text-brand"
            >
              {link}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
