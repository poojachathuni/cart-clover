import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/store/utils";

export function CartSummary({ itemCount, subtotal, checkout = false }: { itemCount: number; subtotal: number; checkout?: boolean }) {
  return (
    <aside aria-label="Order totals" className="summary-panel">
      <h2 className="panel-title">Order summary</h2>
      <div className="summary-lines">
        <div className="summary-line"><span>Items</span><strong>{itemCount}</strong></div>
        <div className="summary-line"><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></div>
      </div>
      <div className="summary-divider" />
      <div className="summary-line summary-total"><span>Total</span><strong>{formatCurrency(subtotal)}</strong></div>
      {!checkout && (
        <Button asChild className="summary-cta">
          <Link to="/checkout">Continue to checkout <ArrowRight aria-hidden="true" /></Link>
        </Button>
      )}
      {checkout && <p className="form-hint mt-4">Taxes and shipping are included in this demo total.</p>}
    </aside>
  );
}