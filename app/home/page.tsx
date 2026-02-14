"use client";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Slider from "@/components/Slider";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function Home() {
  return (
    <>
      <Navbar />
      <Slider />

      <div className="p-8">
        <h2 className="text-xl font-semibold mb-4">Premium Watches</h2>

        <div className="flex gap-6 flex-wrap">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </>
  );
}
