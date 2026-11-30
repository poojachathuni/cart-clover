import { ProductCard } from "@/components/store/ProductCard";
import type { Product } from "@/store/types";

export function ProductGrid({
  products,
  stockByProductId,
}: {
  products: Product[];
  stockByProductId: Record<string, number>;
}) {
  if (products.length === 0) {
    return (
      <div aria-live="polite" className="no-results">
        <p className="font-display text-lg font-semibold text-foreground">No products found</p>
        <p className="mt-1 text-sm">Try another search or clear a filter to see more finds.</p>
      </div>
    );
  }

  return (
    <div aria-label="Products" className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={{ ...product, stock: stockByProductId[product.id] ?? 0 }} />
      ))}
    </div>
  );
}