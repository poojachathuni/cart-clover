import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/orders")({
  head: () => ({
    meta: [
      { title: "Order history — Goodform Market" },
      { name: "description", content: "Find your Goodform Market order history by email." },
      { property: "og:title", content: "Order history — Goodform Market" },
      { property: "og:description", content: "Find your Goodform Market order history by email." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OrdersLayout,
});

function OrdersLayout() {
  return <Outlet />;
}