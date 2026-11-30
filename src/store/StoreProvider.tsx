import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from "react";
import { toast } from "sonner";

import { PRODUCTS } from "@/data/products";
import { storeReducer } from "@/store/reducer";
import type { AppState, Order, OrderItem } from "@/store/types";
import { countCartItems, createInitialState, getCartSubtotal, readPersistedState, selectCartItems, writePersistedState } from "@/store/utils";

interface StoreContextValue {
  state: AppState;
  cartCount: number;
  cartSubtotal: number;
  addToCart: (productId: string) => void;
  setCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  saveLastEmail: (email: string) => void;
  placeOrder: (customer: { fullName: string; email: string; address: string }) => Order | null;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function createId(prefix: string) {
  const randomPart = globalThis.crypto?.randomUUID?.().replaceAll("-", "").slice(0, 8).toUpperCase();
  const fallbackPart = Math.random().toString(36).slice(2, 10).toUpperCase().padEnd(8, "0");
  return `${prefix}-${randomPart || fallbackPart}`;
}

function totalForItems(items: OrderItem[]) {
  return items.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(storeReducer, undefined, createInitialState);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    dispatch({ type: "hydrate", state: readPersistedState() });
  }, []);

  useEffect(() => {
    if (state.hydrated) writePersistedState(state);
  }, [state]);

  const addToCart = useCallback((productId: string) => {
    const currentState = stateRef.current;
    const product = PRODUCTS.find((entry) => entry.id === productId);
    if (!product) return;
    const stock = currentState.stockByProductId[productId] ?? 0;
    const quantity = currentState.cart.get(productId)?.quantity ?? 0;
    if (stock < 1) {
      toast.error("This item is out of stock.");
      return;
    }
    if (quantity >= stock) {
      toast.error(`Only ${stock} available. Your cart already has all of them.`);
      return;
    }
    dispatch({ type: "cart/add", productId });
    toast.success(`${product.name} added to your cart.`);
  }, []);

  const setCartQuantity = useCallback((productId: string, quantity: number) => {
    dispatch({ type: "cart/set-quantity", productId, quantity });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    dispatch({ type: "cart/remove", productId });
    const product = PRODUCTS.find((entry) => entry.id === productId);
    if (product) toast.success(`${product.name} removed from your cart.`);
  }, []);

  const saveLastEmail = useCallback((email: string) => {
    dispatch({ type: "email/set", email });
  }, []);

  const placeOrder = useCallback((customer: { fullName: string; email: string; address: string }) => {
    const currentState = stateRef.current;
    const cartItems = selectCartItems(currentState);
    if (cartItems.length === 0) return null;
    if (cartItems.some((item) => item.quantity > item.stock || item.stock < 1)) {
      toast.error("Some items are no longer available in that quantity. Please review your cart.");
      return null;
    }

    const items: OrderItem[] = cartItems.map(({ product, quantity }) => ({
      productId: product.id,
      name: product.name,
      category: product.category,
      imageEmoji: product.imageEmoji,
      artTone: product.artTone,
      unitPrice: product.price,
      quantity,
    }));
    const order: Order = {
      id: createId("ORD"),
      paymentReference: createId("PAY"),
      customerName: customer.fullName.trim(),
      email: customer.email.trim().toLocaleLowerCase(),
      shippingAddress: customer.address.trim(),
      createdAt: new Date().toISOString(),
      items,
      total: totalForItems(items),
    };

    dispatch({ type: "order/complete", order });
    toast.success("Your order is confirmed.");
    return order;
  }, []);

  const value = useMemo(
    () => ({
      state,
      cartCount: countCartItems(state),
      cartSubtotal: getCartSubtotal(state),
      addToCart,
      setCartQuantity,
      removeFromCart,
      saveLastEmail,
      placeOrder,
    }),
    [addToCart, placeOrder, removeFromCart, saveLastEmail, setCartQuantity, state],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider.");
  return context;
}