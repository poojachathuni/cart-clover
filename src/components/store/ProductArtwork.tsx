import type { Product } from "@/store/types";

export function ProductArtwork({ product, compact = false }: { product: Product; compact?: boolean }) {
  return (
    <div
      aria-label={`${product.name} illustration`}
      className={`product-art product-art--${product.artTone}${compact ? " product-art--compact" : ""}`}
      role="img"
    >
      <span aria-hidden="true" className="product-art-emoji">{product.imageEmoji}</span>
    </div>
  );
}