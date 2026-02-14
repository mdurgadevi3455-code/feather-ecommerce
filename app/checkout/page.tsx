"use client";

import Navbar from "@/components/Navbar";
import { useCart } from "@/context/CartContext";
import { supabase } from "@/lib/supabaseClient";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [paymentType, setPaymentType] = useState("COD");

  const total = cart.reduce(
    (sum: number, item: any) =>
      sum + item.price * item.quantity,
    0
  );

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUserId(data?.user?.id ?? null);
    };
    getUser();
  }, []);

  const handlePlaceOrder = async () => {
    if (!userId) return;

    // 1️⃣ Insert into orders table
    const { data: orderData, error } = await supabase
      .from("orders")
      .insert([
        {
          user_id: userId,
          total_amount: total,
          payment_type: paymentType,
        },
      ])
      .select()
      .single();

    if (error) {
      alert("Something went wrong");
      return;
    }

    // 2️⃣ Insert order items
    const orderItems = cart.map((item: any) => ({
      order_id: orderData.id,
      product_id: item.product_id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
    }));

    await supabase.from("order_items").insert(orderItems);

    // 3️⃣ Success popup
    alert("🎉 Order placed successfully!");

    // 4️⃣ Clear cart
    clearCart();

    // 5️⃣ Go to Orders page
    router.push("/orders");
  };

  return (
    <>
      <Navbar />

      <div className="p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">
          Checkout
        </h2>

        {/* Ordered Products */}
        <div className="space-y-4">
          {cart.map((item: any) => (
            <div
              key={item.product_id}
              className="flex gap-4 border p-4 rounded-lg"
            >
              <img
                src={item.image}
                className="w-20 h-20 rounded"
              />
              <div>
                <h3 className="font-semibold">
                  {item.name}
                </h3>
                <p>Qty: {item.quantity}</p>
                <p>
                  ₹ {item.price * item.quantity}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Payment Options */}
        <div className="mt-8">
          <h3 className="font-semibold mb-2">
            Select Payment Method
          </h3>

          <select
            value={paymentType}
            onChange={(e) =>
              setPaymentType(e.target.value)
            }
            className="border p-2 rounded-lg"
          >
            <option value="COD">Cash on Delivery</option>
            <option value="UPI">UPI</option>
            <option value="EMI">EMI</option>
          </select>
        </div>

        {/* Total & Place Order */}
        <div className="mt-8 flex justify-between items-center">
          <h3 className="font-bold text-lg">
            Total: ₹ {total}
          </h3>

          <button
            onClick={handlePlaceOrder}
            className="bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600 active:scale-95 transition-all"
          >
            Place Order
          </button>
        </div>
      </div>
    </>
  );
}
