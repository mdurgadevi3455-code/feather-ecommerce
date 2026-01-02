"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import Link from "next/link";

export default function Signup() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: "http://localhost:3000/home",
        data: {
          name,
        },
      },
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Verification mail sent. Please check your email.");
      router.push("/login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="bg-white w-full max-w-md p-10 border border-black rounded-xl shadow-sm">
        <h2 className="text-2xl font-bold text-center text-black mb-6">
          Sign Up
        </h2>

        <input
          type="text"
          placeholder="Enter your name"
          className="w-full p-3 mb-4 border border-black rounded-md 
                     text-black caret-black placeholder-gray-500
                     focus:outline-none focus:ring-2 focus:ring-black transition"
          onChange={(e) => setName(e.target.value)}
        />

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
          placeholder="Create a password"
          className="w-full p-3 mb-6 border border-black rounded-md 
                     text-black caret-black placeholder-gray-500
                     focus:outline-none focus:ring-2 focus:ring-black transition"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={signup}
          className="w-full bg-black text-white py-3 rounded-md font-semibold hover:bg-gray-900 transition"
        >
          Sign Up
        </button>

        <p className="text-center text-sm text-black mt-4">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-blue-600 underline font-medium hover:text-blue-700"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
