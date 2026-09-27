import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { OrderConfirmation } from "@/components/checkout/OrderConfirmation";

export const metadata: Metadata = { title: "Order Confirmed" };

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Checkout", href: "/checkout/" }, { label: "Confirmed" }]} />
      <OrderConfirmation orderId={id} />
    </Container>
  );
}
