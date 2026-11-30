import { PRODUCTS } from "@/data/products";
import type { AppState, CartViewItem, Order } from "@/store/types";
import { persistedStoreSchema } from "@/store/schemas";

const STORAGE_KEY = "goodform-market-state-v1";

export function createInitialState(): AppState {
  return {
    stockByProductId: Object.fromEntries(PRODUCTS.map((product) => [product.id, product.stock])),
    cart: new Map(),
    orders: [],
    ordersById: new Map(),
    ordersByEmail: new Map(),
    lastEmail: "",
    hydrated: false,
  };
}

export function createOrderIndexes(orders: Order[]) {
  const ordersById = new Map<string, Order>();
  const ordersByEmail = new Map<string, Order[]>();

  for (const order of orders) {
    ordersById.set(order.id, order);
    const email = order.email.toLocaleLowerCase();
    const grouped = ordersByEmail.get(email) ?? [];
    grouped.push(order);
    ordersByEmail.set(email, grouped);
  }

  return { ordersById, ordersByEmail };
}

export function selectCartItems(state: AppState): CartViewItem[] {
  const items: CartViewItem[] = [];
  for (const [productId, line] of state.cart) {
    const product = PRODUCTS.find((entry) => entry.id === productId);
    if (!product) continue;
    const stock = state.stockByProductId[productId] ?? 0;
    items.push({ product, quantity: line.quantity, stock, subtotal: product.price * line.quantity });
  }
  return items;
}

export function countCartItems(state: AppState) {
  let count = 0;
  for (const line of state.cart.values()) count += line.quantity;
  return count;
}

export function getCartSubtotal(state: AppState) {
  return selectCartItems(state).reduce((total, item) => total + item.subtotal, 0);
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
}

export function formatOrderDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(date));
}

export function createOrderIndexesForState(orders: Order[]) {
  return createOrderIndexes(orders);
}

function hydratedStateFromData(data: unknown): AppState {
  const initial = createInitialState();
  const parsed = persistedStoreSchema.safeParse(data);
  if (!parsed.success) return { ...initial, hydrated: true };

  const saved = parsed.data;
  const stockByProductId = { ...initial.stockByProductId };
  for (const product of PRODUCTS) {
    const savedStock = saved.stockByProductId[product.id];
    if (typeof savedStock === "number") stockByProductId[product.id] = savedStock;
  }

  const cart = new Map<string, { productId: string; quantity: number }>();
  for (const line of saved.cart) {
    const product = PRODUCTS.find((entry) => entry.id === line.productId);
    const stock = stockByProductId[line.productId];
    if (!product || typeof stock !== "number" || stock < 1) continue;
    cart.set(line.productId, {
      productId: line.productId,
      quantity: Math.min(line.quantity, stock),
    });
  }

  const orders = [...saved.orders];
  const { ordersById, ordersByEmail } = createOrderIndexes(orders);
  return {
    stockByProductId,
    cart,
    orders,
    ordersById,
    ordersByEmail,
    lastEmail: saved.lastEmail.toLocaleLowerCase(),
    hydrated: true,
  };
}

export function readPersistedState(): AppState {
  if (typeof window === "undefined") return { ...createInitialState(), hydrated: true };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...createInitialState(), hydrated: true };
    return hydratedStateFromData(JSON.parse(raw));
  } catch {
    return { ...createInitialState(), hydrated: true };
  }
}

export function writePersistedState(state: AppState) {
  if (typeof window === "undefined") return;
  const payload = {
    stockByProductId: state.stockByProductId,
    cart: Array.from(state.cart.values()),
    orders: state.orders,
    lastEmail: state.lastEmail,
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // The store remains usable in this tab when browser storage is unavailable or full.
  }
}