import { describe, expect, it } from "vitest";

import { createInitialState } from "@/store/utils";
import { storeReducer } from "@/store/reducer";
import type { Order } from "@/store/types";

function sampleOrder(productId: string, quantity: number): Order {
  return {
    id: "ORD-ABCD1234",
    paymentReference: "PAY-1234ABCD",
    customerName: "Jordan Lee",
    email: "jordan@example.com",
    shippingAddress: "14 Market Street",
    createdAt: "2026-11-30T05:19:00.000Z",
    items: [{
      productId,
      name: "Test item",
      category: "Home",
      imageEmoji: "☕",
      artTone: "coral",
      unitPrice: 34,
      quantity,
    }],
    total: 34 * quantity,
  };
}

describe("store inventory rules", () => {
  it("does not add more than the available stock", () => {
    const initial = createInitialState();
    const one = storeReducer(initial, { type: "cart/add", productId: "instant-camera" });
    const two = storeReducer(one, { type: "cart/add", productId: "instant-camera" });
    const three = storeReducer(two, { type: "cart/add", productId: "instant-camera" });
    const blocked = storeReducer(three, { type: "cart/add", productId: "instant-camera" });

    expect(blocked.cart.get("instant-camera")?.quantity).toBe(3);
  });

  it("decreases inventory and clears the cart only when checkout fits available stock", () => {
    const initial = createInitialState();
    const stock = initial.stockByProductId["ripple-vase"];
    if (typeof stock !== "number") throw new Error("Expected seeded ripple vase stock.");
    const withCart = storeReducer(initial, { type: "cart/add", productId: "ripple-vase" });
    const completed = storeReducer(withCart, { type: "order/complete", order: sampleOrder("ripple-vase", 1) });

    expect(completed.stockByProductId["ripple-vase"]).toBe(stock - 1);
    expect(completed.cart.size).toBe(0);
  });

  it("never decrements stock below zero when a stale checkout exceeds stock", () => {
    const initial = createInitialState();
    const withCart = storeReducer(initial, { type: "cart/add", productId: "ripple-vase" });
    const staleOrder = sampleOrder("ripple-vase", 5);
    const blocked = storeReducer(withCart, { type: "order/complete", order: staleOrder });

    expect(blocked.stockByProductId["ripple-vase"]).toBe(4);
    expect(blocked.cart.get("ripple-vase")?.quantity).toBe(1);
    expect(blocked.orders).toHaveLength(0);
  });
});