import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, PackageCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { OrderConfirmation } from "@/components/store/OrderConfirmation";
import { useStore } from "@/store/StoreProvider";

export const Route = createFileRoute("/orders/$orderId")({
  head: () => ({
    meta: [
      { title: "Order confirmation — Goodform Market" },
      { name: "description", content: "Review your Goodform Market order confirmation, purchased items, and shipping details." },
      { property: "og:title", content: "Order confirmation — Goodform Market" },
      { property: "og:description", content: "Review your Goodform Market order confirmation, purchased items, and shipping details." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OrderConfirmationPage,
});

function OrderConfirmationPage() {
  const { orderId } = Route.useParams();
  const { state } = useStore();
  const order = state.ordersById.get(orderId.toLocaleUpperCase());

  if (!order) {
    return (
      <main className="page-container store-page">
        <div className="empty-state">
          <div aria-hidden="true" className="empty-icon"><PackageCheck className="size-6" /></div>
          <h1 className="empty-title">Order not found</h1>
          <p className="empty-description">This order isn’t saved in this browser. Check your order history or keep shopping.</p>
          <div className="confirmation-actions">
            <Button asChild variant="outline"><Link to="/orders"><ArrowLeft aria-hidden="true" /> Order history</Link></Button>
            <Button asChild><Link to="/">Keep shopping</Link></Button>
          </div>
        </div>
      </main>
    );
  }

  return <main className="page-container store-page"><OrderConfirmation order={order} /></main>;
}