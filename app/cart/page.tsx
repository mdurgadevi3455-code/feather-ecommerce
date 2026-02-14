"use client";

import Navbar from "@/components/Navbar";
import { useCart } from "@/context/CartContext";
import { Plus, Minus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty } = useCart();
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);

  // 🔹 Get logged in user
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUserId(data?.user?.id ?? null);
    };
    getUser();
  }, []);

  // 🔹 Calculate total price
  const total = cart.reduce(
    (sum: number, item: any) =>
      sum + item.price * item.quantity,
    0
  );

  // 🔹 Buy all items
  const handleBuyAll = () => {
    if (!userId) return;
    router.push("/checkout");
  };

  return (
    <>
      <Navbar />

      <div className="p-8 max-w-4xl mx-auto">
        <h2 className="text-xl font-semibold mb-6">Your Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <>
            <div className="space-y-5">
              {cart.map((item: any) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center p-4 border rounded-xl"
                >
                  <div className="flex gap-4">
                    <img
                      src={item.image}
                      className="w-24 h-24 rounded"
                    />

                    <div>
                      <h3 className="font-semibold">
                        {item.name}
                      </h3>
                      <p className="text-gray-500">
                        {item.brand}
                      </p>
                      <p className="font-bold">
                        ₹ {item.price * item.quantity}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex gap-3 mt-2 items-center">
                        <button
                          onClick={() =>
                            decreaseQty(
                              item.product_id,
                              item.quantity
                            )
                          }
                          className="px-3 py-1 border rounded-lg hover:bg-gray-100"
                        >
                          <Minus size={16} />
                        </button>

                        <span className="font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            increaseQty(
                              item.product_id,
                              item.quantity
                            )
                          }
                          className="px-3 py-1 border rounded-lg hover:bg-gray-100"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 🗑 Dustbin Icon */}
                  <button
                    onClick={() =>
                      removeFromCart(item.product_id)
                    }
                    className="text-red-500 hover:text-red-700 transition-all duration-200 active:scale-90"
                  >
                    <Trash2 size={22} />
                  </button>
                </div>
              ))}
            </div>

            {/* 🔥 FINAL BUY SECTION */}
            <div className="mt-10 p-6 border rounded-xl flex justify-between items-center">
              <h3 className="text-lg font-bold">
                Total: ₹ {total}
              </h3>

              <button
                onClick={handleBuyAll}
                disabled={!userId}
                className={`
                  px-8 py-3 rounded-lg font-semibold transition-all duration-200
                  ${
                    !userId
                      ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                      : "bg-yellow-500 text-white hover:bg-yellow-600 active:scale-95"
                  }
                `}
              >
                {!userId ? "Login first" : "Buy All Items"}
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
