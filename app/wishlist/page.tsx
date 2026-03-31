"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabaseClient";
import { useCart } from "@/context/CartContext";
import { Check } from "lucide-react";

export default function Wishlist() {
  const [items, setItems] = useState<any[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const { addToCart, cart } = useCart();

  // ✅ Track added items
  const [addedItems, setAddedItems] = useState<number[]>([]);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const { data: userData } = await supabase.auth.getUser();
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

  // ❤️ Remove item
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

  // 🛒 Add to cart
  const handleAddToCart = (item: any) => {
    addToCart({
      id: item.product_id,
      name: item.name,
      brand: item.brand,
      price: item.price,
      image: item.image,
    });

    // ✅ Mark as added
    setAddedItems((prev) => [...prev, item.product_id]);
  };

  return (
    <>
      <Navbar />

      <div className="p-6 max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">❤️ Wishlist</h1>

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
            {items.map((item) => {
              const isAdded =
                addedItems.includes(item.product_id) ||
                cart.some(
                  (c: any) => c.product_id === item.product_id
                );

              return (
                <div
                  key={item.id}
                  className="relative border p-4 rounded-xl shadow hover:shadow-md transition"
                >
                  {/* ❤️ Heart */}
                  <button
                    onClick={() => removeItem(item.product_id)}
                    className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center 
                               bg-white rounded-full shadow-md hover:scale-110 transition"
                  >
                    <span className="text-red-500 text-lg">❤️</span>
                  </button>

                  {/* Image */}
                  <img
                    src={item.image}
                    className="h-40 w-full object-cover rounded"
                    alt={item.name}
                  />

                  {/* Info */}
                  <h3 className="mt-2 font-semibold">{item.name}</h3>
                  <p className="text-gray-600">{item.brand}</p>
                  <p className="font-bold mt-1">₹{item.price}</p>

                  {/* 🛒 Button */}
                  <button
                    onClick={() => handleAddToCart(item)}
                    disabled={isAdded}
                    className={`mt-3 w-full py-2 rounded-lg font-semibold transition
                      ${
                        isAdded
                          ? "bg-green-500 text-white cursor-not-allowed flex items-center justify-center gap-2"
                          : "bg-[#F2C200] text-black hover:bg-[#E6B800]"
                      }`}
                  >
                    {isAdded ? (
                      <>
                        <Check size={18} /> Added
                      </>
                    ) : (
                      "Add to Cart"
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}