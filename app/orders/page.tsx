"use client";

import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const { data: userData } = await supabase.auth.getUser();
      const userId = userData?.user?.id;

      if (!userId) return;

      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (!error) setOrders(data || []);
      setLoading(false);
    };

    fetchOrders();
  }, []);

  return (
    <>
      <Navbar />

      <div className="p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">My Orders</h2>

        {loading ? (
          <p>Loading orders...</p>
        ) : orders.length === 0 ? (
          <p>No orders placed yet.</p>
        ) : (
          <div className="space-y-5">
            {orders.map((order: any) => (
              <div
                key={order.id}
                className="p-4 border rounded-xl"
              >
                <p className="font-semibold">
                  Order ID: {order.id}
                </p>
                <p>Total: ₹ {order.total_amount}</p>
                <p>Status: {order.status}</p>
                <p className="text-gray-500 text-sm">
                  {new Date(order.created_at).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
