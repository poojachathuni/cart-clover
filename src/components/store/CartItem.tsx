import { Minus, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ProductArtwork } from "@/components/store/ProductArtwork";
import { useStore } from "@/store/StoreProvider";
import type { CartViewItem } from "@/store/types";
import { formatCurrency } from "@/store/utils";

export function CartItem({ item }: { item: CartViewItem }) {
  const { setCartQuantity, removeFromCart } = useStore();
  const { product, quantity, stock, subtotal } = item;

  return (
    <article className="cart-item">
      <ProductArtwork compact product={product} />
      <div className="cart-item-main">
        <h2 className="cart-item-name">{product.name}</h2>
        <p className="cart-item-meta">{formatCurrency(product.price)} each</p>
        <div className="cart-item-actions">
          <div aria-label={`Quantity for ${product.name}`} className="quantity-control">
            <Button
              aria-label={`Decrease ${product.name} quantity`}
              className="quantity-button"
              onClick={() => setCartQuantity(product.id, quantity - 1)}
              size="icon"
              variant="outline"
            >
              <Minus aria-hidden="true" />
            </Button>
            <span aria-live="polite" className="quantity-value">{quantity}</span>
            <Button
              aria-label={`Increase ${product.name} quantity`}
              className="quantity-button"
              disabled={quantity >= stock}
              onClick={() => setCartQuantity(product.id, quantity + 1)}
              size="icon"
              variant="outline"
            >
              <Plus aria-hidden="true" />
            </Button>
          </div>
          <Button
            aria-label={`Remove ${product.name} from cart`}
            className="h-8 px-2 text-muted-foreground"
            onClick={() => removeFromCart(product.id)}
            size="sm"
            variant="ghost"
          >
            <Trash2 aria-hidden="true" />
            <span className="hidden sm:inline">Remove</span>
          </Button>
        </div>
      </div>
      <p className="cart-line-total">{formatCurrency(subtotal)}</p>
    </article>
  );
}