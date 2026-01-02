"use client";
import Navbar from "@/components/Navbar";
import { useCart } from "@/context/CartContext";
import { Trash2, Plus, Minus } from "lucide-react";

export default function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty } = useCart();

  return (
    <>
      <Navbar />

      <div className="p-8 max-w-4xl mx-auto">
        <h2 className="text-xl font-semibold mb-6">Your Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <div className="space-y-5">
            {cart.map((item: any) => (
              <div key={item.id} className="flex justify-between p-4 border rounded-xl">
                <div className="flex gap-4">
                  <img src={item.image} className="w-24 h-24 rounded" />

                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-gray-500">{item.brand}</p>
                    <p className="font-bold">
                      ₹ {item.price * item.quantity}
                    </p>

                    <div className="flex gap-3 mt-2 items-center">
  <button
    onClick={() => decreaseQty(item.product_id, item.quantity)}
    className="px-3 py-1 border rounded-lg hover:bg-gray-100"
  >
    <Minus size={16} />
  </button>

  <span className="font-semibold">{item.quantity}</span>

  <button
    onClick={() => increaseQty(item.product_id, item.quantity)}
    className="px-3 py-1 border rounded-lg hover:bg-gray-100"
  >
    <Plus size={16} />
  </button>
</div>

                  </div>
                </div>

                <button
  onClick={() => removeFromCart(item.product_id)}
  className="text-red-500 hover:text-red-700"
>
  <Trash2 />
</button>

              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

