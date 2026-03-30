"use client";

import Link from "next/link";
import { ShoppingCart, LogOut, Package, Heart } from "lucide-react";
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
        className="flex items-center gap-2 hover:scale-105 transition"
      >
        <span className="text-xl font-semibold">🪶 Feather</span>
      </Link>

      {/* Right side */}
      <div className="flex items-center gap-6">

        {/* Orders */}
        <Link href="/orders" className="flex items-center gap-2 hover:scale-105 transition">
          <Package size={20} />
          Orders
        </Link>

        {/* ❤️ Wishlist */}
        <Link
          href="/wishlist"
          className="flex items-center gap-2 hover:scale-105 transition"
        >
          <Heart size={20} />
          Wishlist
        </Link>

        {/* Cart */}
        <Link href="/cart" className="flex items-center gap-2 hover:scale-105 transition">
          <ShoppingCart size={20} />
          Cart ({cart.length})
        </Link>

        {/* Logout */}
        <button onClick={handleLogout} className="flex items-center gap-2 hover:scale-105 transition">
          <LogOut size={18} />
          Logout
        </button>

      </div>
    </nav>
  );
}