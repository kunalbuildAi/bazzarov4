import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { OrderConfirmation } from "@/components/checkout/OrderConfirmation";

export function CheckoutSuccessPageView(){
  return <div className="bg-canvas min-h-screen text-ink py-10 md:py-16">
    <Container>
      <Breadcrumbs items={[{label:"Checkout",href:"/checkout/"},{label:"Order status"}]}/>
      <div className="mt-8"><OrderConfirmation/></div>
    </Container>
  </div>;
}
