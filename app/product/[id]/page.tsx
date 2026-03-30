"use client";

import { useParams, useRouter } from "next/navigation";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import { useCart } from "@/context/CartContext";

export default function ProductDetails() {
  const params = useParams();
  const router = useRouter();
  const { addToCart, cart } = useCart();

  const product = products.find(
    (p) => p.id.toString() === params.id
  );

  if (!product) {
    return (
      <>
        <Navbar />
        <p className="text-center mt-10 text-gray-500">
          Product not found
        </p>
      </>
    );
  }

  const isAdded = cart.some(
    (item: any) => item.product_id === product.id
  );

  return (
    <>
      <Navbar />

      <div className="p-6 md:p-10 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 bg-white p-6 rounded-2xl shadow-lg">
          
          {/* Image */}
          <div className="flex justify-center items-center">
            <img
              src={product.image}
              className="w-80 h-80 object-cover rounded-xl hover:scale-105 transition"
              alt={product.name}
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-bold">{product.name}</h1>
              <p className="text-gray-500">{product.brand}</p>
              <p className="text-2xl font-bold mt-4">
                ₹ {product.price}
              </p>

              <p className="mt-5 text-gray-600">
                Premium quality watch with modern design.
              </p>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex flex-col gap-3">
              
              {/* Add to Cart */}
              <button
                onClick={() => addToCart(product)}
                disabled={isAdded}
                className={`py-3 rounded-lg font-semibold ${
                  isAdded
                    ? "bg-green-500 text-white"
                    : "bg-[#F2C200] text-black hover:bg-[#E6B800]"
                }`}
              >
                {isAdded ? "Added ✓" : "Add to Cart"}
              </button>

              {/* Buy Now (NO CART) */}
              <button
                onClick={() =>
                  router.push(`/checkout?buyNow=${product.id}`)
                }
                className="py-3 rounded-lg font-semibold bg-[#F59E0B] text-black hover:bg-[#D97706] transition"
              >
                Buy Now
              </button>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}