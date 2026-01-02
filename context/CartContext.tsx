"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

const CartContext = createContext<any>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<any[]>([]);
  const [userId, setUserId] = useState<string | null>(null);

  /* 🔥 AUTH LISTENER */
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        console.log("USER ID:", session.user.id);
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

    console.log("FETCH CART:", data, error);

    if (!error) setCart(data || []);
  };

  const addToCart = async (product: any) => {
    if (!userId) {
      console.warn("NO USER — LOGIN REQUIRED");
      return;
    }

    console.log("ADDING:", product.name);

    const { data: existing, error } = await supabase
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

  // ✅ Remove item from cart
  const removeFromCart = async (productId: number) => {
    if (!userId) return;

    const { error } = await supabase
      .from("feather_cart_items")
      .delete()
      .eq("user_id", userId)
      .eq("product_id", productId);

    if (!error) {
      fetchCart(userId);
    } else {
      console.error("Error removing item:", error);
    }
  };

  // ✅ Increase quantity
  const increaseQty = async (productId: number, currentQty: number) => {
    if (!userId) return;

    const { error } = await supabase
      .from("feather_cart_items")
      .update({ quantity: currentQty + 1 })
      .eq("user_id", userId)
      .eq("product_id", productId);

    if (!error) {
      fetchCart(userId);
    } else {
      console.error("Error increasing quantity:", error);
    }
  };

  // ✅ Decrease quantity
  const decreaseQty = async (productId: number, currentQty: number) => {
    if (!userId) return;

    if (currentQty <= 1) {
      // If quantity is 1, remove the item instead
      removeFromCart(productId);
    } else {
      const { error } = await supabase
        .from("feather_cart_items")
        .update({ quantity: currentQty - 1 })
        .eq("user_id", userId)
        .eq("product_id", productId);

      if (!error) {
        fetchCart(userId);
      } else {
        console.error("Error decreasing quantity:", error);
      }
    }
  };

  return (
    <CartContext.Provider 
      value={{ 
        cart, 
        userId, 
        addToCart, 
        removeFromCart, 
        increaseQty, 
        decreaseQty 
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);