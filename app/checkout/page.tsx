"use client";

import Navbar from "@/components/Navbar";

export default function Checkout() {
  return (
    <>
      <Navbar />
      <div className="p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">Checkout Page</h2>
        <p>Proceed with your payment here...</p>
      </div>
    </>
  );
}
