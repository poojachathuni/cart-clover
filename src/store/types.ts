export type ProductCategory = "Electronics" | "Fashion" | "Home" | "Sports";

export type ProductArtTone = "lilac" | "citrus" | "mint" | "coral" | "sky" | "rose";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  stock: number;
  imageEmoji: string;
  artTone: ProductArtTone;
  featuredRank: number;
}

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  category: ProductCategory;
  imageEmoji: string;
  artTone: ProductArtTone;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: string;
  paymentReference: string;
  customerName: string;
  email: string;
  shippingAddress: string;
  createdAt: string;
  items: OrderItem[];
  total: number;
}

export interface AppState {
  stockByProductId: Record<string, number>;
  // The cart is keyed by product ID so quantity changes and stock checks stay direct.
  cart: Map<string, CartLine>;
  orders: Order[];
  // These indexes are rebuilt from the canonical order array after hydration and mutations.
  ordersById: Map<string, Order>;
  ordersByEmail: Map<string, Order[]>;
  lastEmail: string;
  hydrated: boolean;
}

export interface CartViewItem {
  product: Product;
  quantity: number;
  stock: number;
  subtotal: number;
}