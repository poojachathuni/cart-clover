import { Link } from "@tanstack/react-router";
import { ShoppingBag, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useStore } from "@/store/StoreProvider";

export function Header() {
  const { cartCount } = useStore();

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link aria-label="Goodform Market home" className="brand-mark" to="/">
          <span className="brand-icon"><Sparkles aria-hidden="true" className="size-4" /></span>
          <span>Goodform Market</span>
        </Link>
        <nav aria-label="Main navigation" className="header-nav">
          <Button asChild className="header-link" variant="ghost">
            <Link activeOptions={{ exact: true }} activeProps={{ "data-status": "active" }} to="/">Shop</Link>
          </Button>
          <Button asChild className="header-link" variant="ghost">
            <Link activeProps={{ "data-status": "active" }} to="/orders">Orders</Link>
          </Button>
          <Button asChild className="header-link cart-nav-link" variant="ghost">
            <Link activeProps={{ "data-status": "active" }} aria-label={`Cart, ${cartCount} items`} to="/cart">
              <ShoppingBag aria-hidden="true" className="size-4" />
              <span className="hidden sm:inline">Cart</span>
              <span aria-label={`${cartCount} items`} className="cart-count">{cartCount}</span>
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}