"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

const CartContext = createContext<any>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<any[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true); // ✅ NEW

  // ✅ FETCH USER ON INITIAL LOAD (CRITICAL FIX)
  useEffect(() => {
    const initUser = async () => {
      const { data } = await supabase.auth.getUser();

      if (data?.user) {
        setUserId(data.user.id);
        await fetchCart(data.user.id);
      }

      setLoading(false); // ✅ IMPORTANT
    };

    initUser();
  }, []);

  /* 🔥 AUTH LISTENER */
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUserId(session.user.id);
        fetchCart(session.user.id);
      } else {
        setUserId(null);
        setCart([]);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchCart = async (uid: string) => {
    const { data, error } = await supabase
      .from("feather_cart_items")
      .select("*")
      .eq("user_id", uid);

    if (!error) setCart(data || []);
  };

  const addToCart = async (product: any) => {
    if (!userId) return;

    const { data: existing } = await supabase
      .from("feather_cart_items")
      .select("*")
      .eq("user_id", userId)
      .eq("product_id", product.id)
      .maybeSingle();

    if (existing) {
      await supabase
        .from("feather_cart_items")
        .update({ quantity: existing.quantity + 1 })
        .eq("id", existing.id);
    } else {
      await supabase.from("feather_cart_items").insert({
        user_id: userId,
        product_id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.image,
        quantity: 1,
      });
    }

    fetchCart(userId);
  };

  const removeFromCart = async (productId: number) => {
    if (!userId) return;

    await supabase
      .from("feather_cart_items")
      .delete()
      .eq("user_id", userId)
      .eq("product_id", productId);

    fetchCart(userId);
  };

  const increaseQty = async (productId: number, currentQty: number) => {
    if (!userId) return;

    await supabase
      .from("feather_cart_items")
      .update({ quantity: currentQty + 1 })
      .eq("user_id", userId)
      .eq("product_id", productId);

    fetchCart(userId);
  };

  const decreaseQty = async (productId: number, currentQty: number) => {
    if (!userId) return;

    if (currentQty <= 1) {
      removeFromCart(productId);
    } else {
      await supabase
        .from("feather_cart_items")
        .update({ quantity: currentQty - 1 })
        .eq("user_id", userId)
        .eq("product_id", productId);

      fetchCart(userId);
    }
  };

  const clearCart = async () => {
    if (!userId) return;

    await supabase
      .from("feather_cart_items")
      .delete()
      .eq("user_id", userId);

    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        userId,
        loading, // ✅ expose loading
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);