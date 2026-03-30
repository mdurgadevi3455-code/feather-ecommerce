"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { supabase } from "@/lib/supabaseClient";
import { products } from "@/data/products";

export default function Checkout() {
  const router = useRouter();

  const { cart = [], userId, clearCart } = useCart();

  const [paymentMethod, setPaymentMethod] = useState("");
  const [upiApp, setUpiApp] = useState("");
  const [loading, setLoading] = useState(false);
  const [buyNowItem, setBuyNowItem] = useState<any>(null);

  // ✅ Get Buy Now product (NO loading bug)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("buyNow");

    if (id) {
      const product = products.find(
        (p) => p.id.toString() === id
      );

      if (product) {
        setBuyNowItem({ ...product, quantity: 1 });
      }
    }
  }, []);

  // ✅ Decide items
  const finalItems = buyNowItem ? [buyNowItem] : cart;
  const isBuyNow = !!buyNowItem;

  // ✅ Total
  const total = finalItems.reduce(
    (sum: number, item: any) =>
      sum + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = async () => {
    if (!paymentMethod) return alert("Select payment method");

    if (paymentMethod === "UPI" && !upiApp) {
      return alert("Select UPI app");
    }

    if (!userId) return alert("Login first");
    if (finalItems.length === 0) return alert("No items");

    setLoading(true);

    try {
      // 1️⃣ Create Order
      const { data: order, error } = await supabase
        .from("orders")
        .insert([
          {
            user_id: userId,
            total_amount: total,
            payment_type:
              paymentMethod === "UPI"
                ? `UPI - ${upiApp}`
                : paymentMethod,
          },
        ])
        .select()
        .single();

      if (error) throw error;

      // 2️⃣ Insert Order Items
      const orderItems = finalItems.map((item: any) => ({
        order_id: order.id,
        product_id: item.product_id || item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      }));

      const { error: itemError } = await supabase
        .from("order_items")
        .insert(orderItems);

      if (itemError) throw itemError;

      // ✅ Clear cart ONLY if cart checkout
      if (!isBuyNow) {
        await clearCart();
      }

      alert("Order placed successfully 🎉");
      router.push("/orders");

    } catch (err) {
      console.error(err);
      alert("Order failed");
    }

    setLoading(false);
  };

  return (
    <>
      <Navbar />

      <div className="p-6 max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Checkout</h1>

        {/* 🛒 Items */}
        {finalItems.length === 0 ? (
          <p className="text-gray-500">No items to checkout</p>
        ) : (
          finalItems.map((item: any, i: number) => (
            <div
              key={i}
              className="flex justify-between items-center border-b py-3"
            >
              <div className="flex gap-3 items-center">
                <img
                  src={item.image}
                  className="w-14 h-14 rounded object-cover"
                  alt={item.name}
                />
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    ₹{item.price} × {item.quantity}
                  </p>
                </div>
              </div>

              <p className="font-semibold">
                ₹{item.price * item.quantity}
              </p>
            </div>
          ))
        )}

        {/* 💳 Payment */}
        <select
          value={paymentMethod}
          onChange={(e) => {
            setPaymentMethod(e.target.value);
            setUpiApp(""); // reset UPI if changed
          }}
          className="border p-2 mt-4 w-full rounded-lg"
        >
          <option value="">Select Payment Method</option>
          <option value="COD">Cash on Delivery</option>
          <option value="UPI">UPI</option>
          <option value="Card">Card</option>
        </select>

        {/* 🔥 UPI App Selection */}
        {paymentMethod === "UPI" && (
          <select
            value={upiApp}
            onChange={(e) => setUpiApp(e.target.value)}
            className="border p-2 mt-3 w-full rounded-lg"
          >
            <option value="">Select UPI App</option>
            <option value="GPay">Google Pay</option>
            <option value="PhonePe">PhonePe</option>
            <option value="Paytm">Paytm</option>
            <option value="Other">Other UPI</option>
          </select>
        )}

        {/* 💰 Total */}
        <div className="flex justify-between mt-4 text-lg font-semibold">
          <span>Total</span>
          <span>₹{total}</span>
        </div>

        {/* 🟠 Buy Now */}
        <button
          onClick={handlePlaceOrder}
          disabled={loading}
          className="w-full mt-5 py-3 rounded-lg font-semibold text-black bg-[#F59E0B] hover:bg-[#D97706] hover:shadow-lg transition-all duration-200 active:scale-95"
        >
          {loading ? "Processing..." : "Buy Now"}
        </button>
      </div>
    </>
  );
}