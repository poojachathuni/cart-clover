import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CartSummary } from "@/components/store/CartSummary";
import { CheckoutForm } from "@/components/store/CheckoutForm";
import { ProductArtwork } from "@/components/store/ProductArtwork";
import { useStore } from "@/store/StoreProvider";
import { selectCartItems } from "@/store/utils";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Goodform Market" },
      { name: "description", content: "Enter your shipping details and complete your Goodform Market order." },
      { property: "og:title", content: "Checkout — Goodform Market" },
      { property: "og:description", content: "Enter your shipping details and complete your Goodform Market order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { state, cartCount, cartSubtotal } = useStore();
  const items = selectCartItems(state);

  return (
    <main className="page-container store-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">One last step</p>
          <h1 className="page-title mt-2">Checkout</h1>
          <p className="page-description">Your details stay in this browser for this demo order.</p>
        </div>
        <Button asChild className="hidden sm:inline-flex" variant="ghost"><Link to="/cart"><ArrowLeft aria-hidden="true" /> Back to cart</Link></Button>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <div aria-hidden="true" className="empty-icon"><ShoppingBag className="size-6" /></div>
          <h2 className="empty-title">Nothing to check out yet.</h2>
          <p className="empty-description">Add a find to your cart and it will be waiting here.</p>
          <Button asChild className="empty-cta"><Link to="/">Continue shopping</Link></Button>
        </div>
      ) : (
        <div className="checkout-layout">
          <CheckoutForm />
          <aside className="grid gap-3">
            <div className="summary-panel">
              <h2 className="panel-title">Your items</h2>
              <div className="checkout-items">
                {items.map((item) => (
                  <div className="checkout-item" key={item.product.id}>
                    <ProductArtwork compact product={item.product} />
                    <div className="checkout-item-copy">
                      <p className="checkout-item-name">{item.product.name}</p>
                      <p className="checkout-item-detail">Qty {item.quantity} · {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(item.product.price)} each</p>
                    </div>
                    <strong className="text-sm text-foreground">{new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(item.subtotal)}</strong>
                  </div>
                ))}
              </div>
            </div>
            <CartSummary checkout itemCount={cartCount} subtotal={cartSubtotal} />
          </aside>
        </div>
      )}
    </main>
  );
}