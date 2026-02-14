"use client";

import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabaseClient";
import { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const { data: userData } =
        await supabase.auth.getUser();

      const userId = userData?.user?.id;
      if (!userId) return;

      const { data } = await supabase
        .from("orders")
        .select(`
          *,
          order_items (*)
        `)
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      setOrders(data || []);
    };

    fetchOrders();
  }, []);

  return (
    <>
      <Navbar />

      <div className="p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">
          My Orders
        </h2>

        {orders.length === 0 ? (
          <p>No orders placed yet.</p>
        ) : (
          orders.map((order: any) => (
            <div
              key={order.id}
              className="mb-8 border p-5 rounded-xl"
            >
              <p className="font-bold">
                Order ID: {order.id}
              </p>
              <p>Total: ₹ {order.total_amount}</p>
              <p>Payment: {order.payment_type}</p>

              <div className="mt-4 space-y-3">
                {order.order_items.map(
                  (item: any) => (
                    <div
                      key={item.id}
                      className="flex gap-4"
                    >
                      <img
                        src={item.image}
                        className="w-16 h-16 rounded"
                      />
                      <div>
                        <p>{item.name}</p>
                        <p>Qty: {item.quantity}</p>
                        <p>
                          ₹{" "}
                          {item.price *
                            item.quantity}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
