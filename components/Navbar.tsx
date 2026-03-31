"use client";

import Link from "next/link";
import { ShoppingCart, Heart, Package, LogOut, Search } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const { cart } = useCart();
  const router = useRouter();

  const [search, setSearch] = useState("");

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  // ✅ SEARCH FUNCTION
  const handleSearch = () => {
    const trimmed = search.trim();
    if (!trimmed) return;

    // 🔥 FORCE NAVIGATION (STRONG FIX)
    window.location.href = `/search?q=${encodeURIComponent(trimmed)}`;
  };

  return (
    <nav className="bg-[#131921] text-white px-4 md:px-8 py-3 flex items-center justify-between gap-3 relative z-50">

      {/* 🪶 Logo */}
      <Link
        href="/home"
        className="text-lg md:text-xl font-bold hover:scale-105 transition whitespace-nowrap"
      >
        🪶 Feather
      </Link>

      {/* Right Side */}
      <div className="flex items-center gap-3 md:gap-6 text-sm">

        {/* Orders */}
        <Link href="/orders" className="hover:scale-110 transition">
          <Package size={20} />
        </Link>

        {/* Wishlist */}
        <Link href="/wishlist" className="hover:scale-110 transition">
          <Heart size={20} />
        </Link>

        {/* Cart */}
        <Link href="/cart" className="relative hover:scale-110 transition">
          <ShoppingCart size={20} />
          <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs px-1 rounded-full">
            {cart.length}
          </span>
        </Link>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="hover:scale-110 transition"
        >
          <LogOut size={20} />
        </button>

      </div>
    </nav>
  );
}