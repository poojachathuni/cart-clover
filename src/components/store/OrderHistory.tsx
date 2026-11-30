import { FormEvent, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStore } from "@/store/StoreProvider";
import { historyEmailSchema } from "@/store/schemas";
import { formatCurrency, formatOrderDate } from "@/store/utils";

export function OrderHistory() {
  const { state, saveLastEmail } = useStore();
  const [email, setEmail] = useState(state.lastEmail);
  const [searchedEmail, setSearchedEmail] = useState(state.lastEmail);
  const [error, setError] = useState("");

  useEffect(() => {
    if (state.lastEmail && !email) {
      setEmail(state.lastEmail);
      setSearchedEmail(state.lastEmail);
    }
  }, [email, state.lastEmail]);

  const orders = searchedEmail
    ? [...(state.ordersByEmail.get(searchedEmail.toLocaleLowerCase()) ?? [])].sort(
        (first, second) => new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime(),
      )
    : [];

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = historyEmailSchema.safeParse(email);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Enter a valid email address.");
      return;
    }
    const normalizedEmail = result.data.toLocaleLowerCase();
    setEmail(normalizedEmail);
    setSearchedEmail(normalizedEmail);
    setError("");
    saveLastEmail(normalizedEmail);
  }

  return (
    <>
      <form className="history-search" noValidate onSubmit={handleSearch}>
        <div className="form-field history-email-field">
          <Label className="form-label" htmlFor="history-email">Customer email</Label>
          <Input autoComplete="email" className="form-input" id="history-email" maxLength={255} onChange={(event) => setEmail(event.target.value)} type="email" value={email} />
          {error && <p className="field-error" id="history-email-error">{error}</p>}
        </div>
        <Button className="history-search-button" type="submit"><Search aria-hidden="true" /> Find orders</Button>
      </form>

      {!searchedEmail ? (
        <div className="empty-state">
          <div aria-hidden="true" className="empty-icon"><Search className="size-6" /></div>
          <h2 className="empty-title">Look up your orders</h2>
          <p className="empty-description">Enter the email used at checkout to find your purchase history.</p>
        </div>
      ) : orders.length > 0 ? (
        <div aria-label="Orders" className="history-list">
          {orders.map((order) => (
            <Link className="history-row" key={order.id} params={{ orderId: order.id }} to="/orders/$orderId">
              <span className="history-order-id">{order.id}</span>
              <span className="history-meta">{formatOrderDate(order.createdAt)}</span>
              <span className="history-meta">{order.items.reduce((count, item) => count + item.quantity, 0)} items</span>
              <span className="history-total">{formatCurrency(order.total)} <ArrowUpRight aria-hidden="true" className="ml-1 inline size-4" /></span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div aria-hidden="true" className="empty-icon"><Search className="size-6" /></div>
          <h2 className="empty-title">No orders found</h2>
          <p className="empty-description">There are no orders saved for {searchedEmail}. Check the address and try again.</p>
        </div>
      )}
    </>
  );
}