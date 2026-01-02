"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import Link from "next/link";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      router.push("/home");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="bg-white w-full max-w-md p-10 border border-black rounded-xl shadow-sm">
        <h2 className="text-2xl font-bold text-center text-black mb-6">
          Login
        </h2>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full p-3 mb-4 border border-black rounded-md 
                     text-black caret-black placeholder-gray-500
                     focus:outline-none focus:ring-2 focus:ring-black transition"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter your password"
          className="w-full p-3 mb-6 border border-black rounded-md 
                     text-black caret-black placeholder-gray-500
                     focus:outline-none focus:ring-2 focus:ring-black transition"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full bg-black text-white py-3 rounded-md font-semibold hover:bg-gray-900 transition"
        >
          Login
        </button>

        <p className="text-center text-sm text-black mt-4">
          New user?{" "}
          <Link
            href="/signup"
            className="text-blue-600 underline font-medium hover:text-blue-700"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
