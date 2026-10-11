import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { OrderConfirmation } from "@/components/checkout/OrderConfirmation";

export function CheckoutSuccessPageView() {
  const [orderId, setOrderId] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      setOrderId(params.get("id") || undefined);
    }
  }, []);

  return (
    <div className="bg-canvas min-h-screen text-ink py-10 md:py-16">
      <Container>
        <Breadcrumbs items={[{ label: "Checkout", href: "/checkout/" }, { label: "Confirmed" }]} />
        <div className="mt-8">
          <OrderConfirmation orderId={orderId} />
        </div>
      </Container>
    </div>
  );
}
