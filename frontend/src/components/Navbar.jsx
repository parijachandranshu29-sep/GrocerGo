import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { ShoppingCart, Sprout } from "lucide-react";

const Navbar = () => {
  const { items } = useSelector((s) => s.cart);
  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <nav className="bg-brand-700 text-white sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <Sprout className="w-7 h-7 text-accent-500" />
          <span className="text-xl font-bold tracking-tight">GrocerGo</span>
        </Link>

        <Link to="/cart" className="relative flex items-center p-2 hover:bg-brand-600 rounded-lg transition">
          <ShoppingCart className="w-6 h-6" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-accent-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
