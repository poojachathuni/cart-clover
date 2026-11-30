import type { AppState, Order } from "@/store/types";
import { createOrderIndexes } from "@/store/utils";

export type StoreAction =
  | { type: "hydrate"; state: AppState }
  | { type: "cart/add"; productId: string }
  | { type: "cart/set-quantity"; productId: string; quantity: number }
  | { type: "cart/remove"; productId: string }
  | { type: "order/complete"; order: Order }
  | { type: "email/set"; email: string };

export function storeReducer(state: AppState, action: StoreAction): AppState {
  if (action.type === "hydrate") return { ...action.state, hydrated: true };

  if (action.type === "cart/add") {
    const stock = state.stockByProductId[action.productId] ?? 0;
    const currentQuantity = state.cart.get(action.productId)?.quantity ?? 0;
    if (stock < 1 || currentQuantity >= stock) return state;
    const cart = new Map(state.cart);
    cart.set(action.productId, { productId: action.productId, quantity: currentQuantity + 1 });
    return { ...state, cart };
  }

  if (action.type === "cart/set-quantity") {
    const current = state.cart.get(action.productId);
    if (!current || !Number.isFinite(action.quantity)) return state;
    const stock = state.stockByProductId[action.productId] ?? 0;
    const quantity = Math.min(Math.max(0, Math.trunc(action.quantity)), stock);
    const cart = new Map(state.cart);
    if (quantity === 0) cart.delete(action.productId);
    else cart.set(action.productId, { productId: action.productId, quantity });
    return { ...state, cart };
  }

  if (action.type === "cart/remove") {
    if (!state.cart.has(action.productId)) return state;
    const cart = new Map(state.cart);
    cart.delete(action.productId);
    return { ...state, cart };
  }

  if (action.type === "email/set") return { ...state, lastEmail: action.email.toLocaleLowerCase() };

  if (action.type === "order/complete") {
    if (action.order.items.length !== state.cart.size) return state;
    for (const item of action.order.items) {
      const stock = state.stockByProductId[item.productId];
      const cartLine = state.cart.get(item.productId);
      if (
        typeof stock !== "number" ||
        !cartLine ||
        cartLine.quantity !== item.quantity ||
        item.quantity > stock
      ) {
        return state;
      }
    }

    const stockByProductId = { ...state.stockByProductId };
    for (const item of action.order.items) {
      stockByProductId[item.productId] = Math.max(0, (stockByProductId[item.productId] ?? 0) - item.quantity);
    }
    const orders = [...state.orders, action.order];
    const { ordersById, ordersByEmail } = createOrderIndexes(orders);
    return {
      ...state,
      stockByProductId,
      cart: new Map(),
      orders,
      ordersById,
      ordersByEmail,
      lastEmail: action.order.email.toLocaleLowerCase(),
    };
  }

  return state;
}