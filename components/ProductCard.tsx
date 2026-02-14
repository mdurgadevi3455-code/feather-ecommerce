"use client";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: any) {
  const router = useRouter();
  const { cart, addToCart, userId } = useCart();

  const isAdded = cart.some(
    (item: any) => item.product_id === product.id
  );

  const handleBuyNow = () => {
    if (!userId) return;
    router.push("/checkout");
  };

  return (
    <div className="w-64 bg-white shadow rounded-xl p-4">
      <img
        src={product.image}
        className="h-40 w-full object-cover rounded"
        alt={product.name}
      />

      <h3 className="mt-2 font-semibold">{product.name}</h3>
      <p className="text-gray-500">{product.brand}</p>
      <p className="font-bold mt-1">₹ {product.price}</p>

      {/* Add to Cart Button */}
      <button
        onClick={() => addToCart(product)}
        disabled={!userId || isAdded}
        className={`
          mt-4 w-full py-2 rounded-lg font-semibold transition-all duration-200
          ${
            !userId
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : isAdded
              ? "bg-green-500 text-white cursor-not-allowed"
              : "bg-black text-white hover:bg-gray-800 active:scale-95"
          }
        `}
      >
        {!userId ? "Login first" : isAdded ? "Added ✓" : "Add to Cart"}
      </button>

      {/* Buy Now Button */}
      <button
        onClick={handleBuyNow}
        disabled={!userId}
        className={`
          mt-3 w-full py-2 rounded-lg font-semibold transition-all duration-200
          ${
            !userId
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "bg-yellow-500 text-white hover:bg-yellow-600 active:scale-95"
          }
        `}
      >
        {!userId ? "Login first" : "Buy Now"}
      </button>
    </div>
  );
}
