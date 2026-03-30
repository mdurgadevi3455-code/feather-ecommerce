"use client";

import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function ProductCard({ product }: any) {
  const { cart, addToCart, userId } = useCart();
  const router = useRouter();

  const [liked, setLiked] = useState(false);

  // ✅ Check if already liked
  useEffect(() => {
    const checkWishlist = async () => {
      if (!userId) return;

      const { data } = await supabase
        .from("feather_wishlist")
        .select("*")
        .eq("user_id", userId)
        .eq("product_id", product.id)
        .maybeSingle();

      if (data) setLiked(true);
    };

    checkWishlist();
  }, [userId, product.id]);

  // ❤️ Toggle Wishlist
  const handleWishlist = async () => {
    if (!userId) return alert("Login first");

    if (liked) {
      // remove
      await supabase
        .from("feather_wishlist")
        .delete()
        .eq("user_id", userId)
        .eq("product_id", product.id);

      setLiked(false);
    } else {
      // add
      await supabase.from("feather_wishlist").insert({
        user_id: userId,
        product_id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.image,
      });

      setLiked(true);
    }
  };

  const isAdded = cart.some(
    (item: any) => item.product_id === product.id
  );

  return (
    <div className="w-64 bg-white shadow rounded-xl p-4 hover:shadow-lg transition">

      {/* IMAGE */}
      <div className="relative">
        <img
          src={product.image}
          className="h-40 w-full object-cover rounded"
        />

        {/* ❤️ */}
        <button
          onClick={handleWishlist}
          className="absolute top-2 right-2 bg-white p-2 rounded-full shadow"
        >
          <Heart
            size={18}
            className={liked ? "text-red-500 fill-red-500" : "text-gray-600"}
          />
        </button>
      </div>

      <h3 className="mt-2 font-semibold">{product.name}</h3>
      <p className="text-gray-500">{product.brand}</p>
      <p className="font-bold">₹ {product.price}</p>

      {/* View */}
      <button
        onClick={() => router.push(`/product/${product.id}`)}
        className="mt-3 w-full border py-2 rounded"
      >
        View Details
      </button>

      {/* Cart */}
      <button
  onClick={() => addToCart(product)}
  disabled={!userId || isAdded}
  className={`
    mt-2 w-full py-2 rounded font-semibold transition-all duration-200
    ${
      !userId
        ? "bg-gray-300 text-gray-600 cursor-not-allowed"
        : isAdded
        ? "bg-green-500 text-white cursor-not-allowed"
        : "bg-yellow-400 text-black hover:bg-yellow-500 active:scale-95"
    }
  `}
>
  {!userId ? "Login first" : isAdded ? "Added ✓" : "Add to Cart"}
</button>
    </div>
  );
}