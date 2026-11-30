import { createFileRoute } from "@tanstack/react-router";

import { OrderHistory } from "@/components/store/OrderHistory";

export const Route = createFileRoute("/orders/")({
  head: () => ({
    meta: [
      { title: "Order history — Goodform Market" },
      { name: "description", content: "Look up your Goodform Market orders by the email used at checkout." },
      { property: "og:title", content: "Order history — Goodform Market" },
      { property: "og:description", content: "Look up your Goodform Market orders by the email used at checkout." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OrderHistoryPage,
});

function OrderHistoryPage() {
  return (
    <main className="page-container store-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Your Goodform purchases</p>
          <h1 className="page-title mt-2">Order history</h1>
          <p className="page-description">Find past orders by entering the email used at checkout.</p>
        </div>
      </div>
      <OrderHistory />
    </main>
  );
}