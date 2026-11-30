import { Link } from "@tanstack/react-router";
import { ArrowLeft, ShoppingBag } from "lucide-react";

import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { CartItem } from "@/components/store/CartItem";
import { CartSummary } from "@/components/store/CartSummary";
import { useStore } from "@/store/StoreProvider";
import { selectCartItems } from "@/store/utils";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your cart — Goodform Market" },
      { name: "description", content: "Review your Goodform Market finds and update quantities before checkout." },
      { property: "og:title", content: "Your cart — Goodform Market" },
      { property: "og:description", content: "Review your Goodform Market finds and update quantities before checkout." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { state, cartCount, cartSubtotal } = useStore();
  const items = selectCartItems(state);

  return (
    <main className="page-container store-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Good choices so far</p>
          <h1 className="page-title mt-2">Your cart</h1>
          <p className="page-description">{cartCount} {cartCount === 1 ? "item" : "items"} ready for checkout.</p>
        </div>
        <Button asChild className="hidden sm:inline-flex" variant="ghost"><Link to="/"><ArrowLeft aria-hidden="true" /> Keep shopping</Link></Button>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <div aria-hidden="true" className="empty-icon"><ShoppingBag className="size-6" /></div>
          <h2 className="empty-title">Your cart is waiting for a good find.</h2>
          <p className="empty-description">Explore the collection and add something you’ll love using.</p>
          <Button asChild className="empty-cta"><Link to="/">Continue shopping</Link></Button>
        </div>
      ) : (
        <div className="cart-layout">
          <div aria-label="Cart items" className="cart-list">
            {items.map((item) => <CartItem item={item} key={item.product.id} />)}
          </div>
          <CartSummary itemCount={cartCount} subtotal={cartSubtotal} />
        </div>
      )}
    </main>
  );
}