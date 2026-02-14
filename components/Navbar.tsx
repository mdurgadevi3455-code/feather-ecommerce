"use client";

import Link from "next/link";
import { ShoppingCart, LogOut, Package } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { cart } = useCart();
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-black text-white">
      
      {/* Logo */}
      <Link
        href="/home"
        className="flex items-center gap-2
                   transition-all duration-200
                   hover:text-white hover:scale-105"
      >
        <span className="flex items-center gap-2 text-xl font-semibold">
          🪶 Feather
        </span>
      </Link>

      {/* Right side */}
      <div className="flex items-center gap-6">

        {/* Orders */}
        <Link
          href="/orders"
          className="flex items-center gap-2
                     transition-all duration-200
                     hover:text-white hover:scale-105"
        >
          <Package size={20} />
          Orders
        </Link>

        {/* Cart */}
        <Link
          href="/cart"
          className="flex items-center gap-2
                     transition-all duration-200
                     hover:text-white hover:scale-105"
        >
          <ShoppingCart size={20} />
          Cart ({cart.length})
        </Link>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2
                     transition-all duration-200
                     hover:text-white hover:scale-105"
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>
    </nav>
  );
}
