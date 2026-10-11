import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { OrderConfirmation } from "@/components/checkout/OrderConfirmation";

export const metadata: Metadata = { 
  title: "Commission Confirmed — BAZZARO",
  description: "Your BAZZARO order has been confirmed. View order details and transit status."
};

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  return (
    <div className="bg-canvas min-h-screen text-ink py-10 md:py-16">
      <Container>
        <Breadcrumbs items={[{ label: "Checkout", href: "/checkout/" }, { label: "Confirmed" }]} />
        <div className="mt-8">
          <OrderConfirmation orderId={id} />
        </div>
      </Container>
    </div>
  );
}
