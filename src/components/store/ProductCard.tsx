import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ProductArtwork } from "@/components/store/ProductArtwork";
import { useStore } from "@/store/StoreProvider";
import type { Product } from "@/store/types";
import { formatCurrency } from "@/store/utils";

export function ProductCard({ product }: { product: Product }) {
  const { state, addToCart } = useStore();
  const stock = state.stockByProductId[product.id] ?? 0;
  const inCart = state.cart.get(product.id)?.quantity ?? 0;
  const outOfStock = stock === 0;

  return (
    <article className="product-card">
      <div className="relative">
        <ProductArtwork product={product} />
        <span className={`stock-chip${outOfStock ? " stock-chip--empty" : ""}`}>
          {outOfStock ? "Out of stock" : `${stock} left`}
        </span>
      </div>
      <div className="product-card-content">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-card-footer">
          <span className="product-price">{formatCurrency(product.price)}</span>
          <Button
            aria-label={outOfStock ? `${product.name} is out of stock` : `${inCart > 0 ? "Add one more" : "Add to cart"}: ${product.name}`}
            className="product-add-button"
            disabled={outOfStock}
            onClick={() => addToCart(product.id)}
            size="sm"
            variant={inCart > 0 ? "secondary" : "default"}
          >
            <Plus aria-hidden="true" />
            <span className="hidden md:inline">{inCart > 0 ? "Add one more" : "Add to cart"}</span>
            <span className="md:hidden">{inCart > 0 ? "Add one" : "Add"}</span>
          </Button>
        </div>
      </div>
    </article>
  );
}