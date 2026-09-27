import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "/account/", label: "Profile" },
  { href: "/account/orders/", label: "Orders" },
  { href: "/wishlist/", label: "Wishlist" },
  { href: "/account/addresses/", label: "Addresses" },
  { href: "/lookbook/", label: "Lookbook" },
];

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Account" }]} />
      <h1 className="font-display text-3xl md:text-5xl mt-4 mb-10">My Account</h1>

      <div className="grid lg:grid-cols-[200px_1fr] gap-8 lg:gap-12">
        <nav aria-label="Account" className="lg:sticky lg:top-28 lg:self-start">
          <ul className="space-y-3">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "block text-[13px] uppercase tracking-widest-plus hover:text-red transition-colors",
                    "text-ink/70"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>{children}</div>
      </div>
    </Container>
  );
}
