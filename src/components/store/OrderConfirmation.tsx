import { Link } from "@tanstack/react-router";
import { Check, PackageCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Order } from "@/store/types";
import { formatCurrency, formatOrderDate } from "@/store/utils";

export function OrderConfirmation({ order }: { order: Order }) {
  return (
    <div className="order-confirmation">
      <div className="confirmation-heading">
        <div aria-hidden="true" className="order-success-mark"><Check className="size-7" /></div>
        <p className="eyebrow mt-5">Order placed</p>
        <h1 className="confirmation-title">Thank you, {order.customerName.split(" ")[0]}.</h1>
        <p className="confirmation-lead">Your order is confirmed. We’ve saved the details below for your records.</p>
        <span className="order-id">{order.id}</span>
      </div>

      <section aria-label="Order details" className="confirmation-panel">
        <div>
          <h2 className="panel-title">Your items</h2>
          <div className="confirmation-items">
            {order.items.map((item) => (
              <div className="confirmation-item" key={item.productId}>
                <span className="confirmation-item-name">
                  {item.name} <span className="confirmation-item-quantity">× {item.quantity}</span>
                </span>
                <span className="confirmation-item-price">{formatCurrency(item.unitPrice * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="summary-divider" />
          <div className="summary-line summary-total"><span>Total paid</span><strong>{formatCurrency(order.total)}</strong></div>
        </div>

        <div className="confirmation-details">
          <div>
            <p className="detail-label">Payment reference</p>
            <p className="detail-value font-mono">{order.paymentReference}</p>
          </div>
          <div>
            <p className="detail-label">Order date</p>
            <p className="detail-value">{formatOrderDate(order.createdAt)}</p>
          </div>
          <div>
            <p className="detail-label">Shipping to</p>
            <p className="detail-value">{order.customerName}<br />{order.shippingAddress}</p>
            <p className="detail-value">{order.email}</p>
          </div>
        </div>
      </section>

      <div className="confirmation-actions">
        <Button asChild variant="outline"><Link to="/orders"><PackageCheck aria-hidden="true" /> Order history</Link></Button>
        <Button asChild><Link to="/">Keep shopping</Link></Button>
      </div>
    </div>
  );
}