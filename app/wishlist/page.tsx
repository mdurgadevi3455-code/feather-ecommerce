"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabaseClient";

export default function Wishlist() {
  const [items, setItems] = useState<any[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const { data: userData } = await supabase.auth.getUser();

        // ✅ FIXED: no undefined issue
        const uid = userData?.user?.id ?? null;
        setUserId(uid);

        if (!uid) {
          setItems([]);
          return;
        }

        const { data, error } = await supabase
          .from("feather_wishlist")
          .select("*")
          .eq("user_id", uid);

        if (error) {
          console.error(error);
          return;
        }

        setItems(data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  // ✅ Remove item
  const removeItem = async (productId: number) => {
    if (!userId) return;

    await supabase
      .from("feather_wishlist")
      .delete()
      .eq("user_id", userId)
      .eq("product_id", productId);

    setItems((prev) =>
      prev.filter((item) => item.product_id !== productId)
    );
  };

  return (
    <>
      <Navbar />

      <div className="p-6 max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">❤️ Wishlist</h1>

        {/* 🔄 Loading */}
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : !userId ? (
          <p className="text-center text-gray-500">
            Please login to view wishlist
          </p>
        ) : items.length === 0 ? (
          <p className="text-center text-gray-500">
            No wishlist items
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="border p-4 rounded-xl shadow hover:shadow-md transition"
              >
                <img
                  src={item.image}
                  className="h-40 w-full object-cover rounded"
                  alt={item.name}
                />

                <h3 className="mt-2 font-semibold">{item.name}</h3>
                <p className="text-gray-600">{item.brand}</p>
                <p className="font-bold mt-1">₹{item.price}</p>

                {/* ❤️ Remove */}
                <button
                  onClick={() => removeItem(item.product_id)}
                  className="mt-3 w-full py-2 rounded-lg text-red-500 border border-red-500 hover:bg-red-50 transition"
                >
                  Remove ❤️
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}  