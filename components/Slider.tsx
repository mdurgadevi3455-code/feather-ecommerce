
"use client";

import { useEffect, useState } from "react";

const images = ["/s1.png", "/s2.png", "/s3.png"];

export default function Slider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000); 

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-64 overflow-hidden">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`slide-${index}`}
          className={`absolute w-full h-full object-cover transition-opacity duration-700
            ${index === current ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>
  );
}
