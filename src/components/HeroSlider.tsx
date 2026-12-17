"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

interface HeroSlide {
  image: string;
  alt: string;
  cta: { label: string; href: string };
}

const SLIDES: HeroSlide[] = [
  {
    image:
      "https://res.cloudinary.com/dymnrefpr/image/upload/v1797492117/kivuivzhjwr7a8zklrex.jpg",
    alt: "YesFashionsBD Festive Collection Banner",
    cta: { label: "Shop All Collections", href: "/products" },
  },
  {
    image:
      "https://res.cloudinary.com/dymnrefpr/image/upload/v1797492117/uvzvt06ri03ccjazkhx8.jpg",
    alt: "YesFashionsBD Heritage & Modest Wear Banner",
    cta: { label: "Shop Sharee Collection", href: "/products?category=sharee" },
  },
  {
    image:
      "https://res.cloudinary.com/dymnrefpr/image/upload/v1797492117/obxtllzwruuxsnjhkyla.jpg",
    alt: "YesFashionsBD Men's Collection Banner",
    cta: { label: "Shop Formal & Shirts", href: "/products?category=shirt" },
  },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[active];

  return (
    <section className="relative w-full min-h-[380px] sm:min-h-[480px] lg:min-h-[560px] overflow-hidden bg-[#f1f2f5] flex items-center">
      {/* Full-Width Edge-to-Edge Banner Image (No gradient overlay) */}
      <img
        src={slide.image}
        alt={slide.alt}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      

      {/* Left / Right Edge Carousel Arrows */}
      <button
        type="button"
        onClick={() => setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
        aria-label="Previous slide"
        className="hidden sm:grid absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/25 bg-[#181b29]/55 hover:bg-[#dc143c] hover:border-[#dc143c] text-white place-items-center backdrop-blur-xs transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={() => setActive((prev) => (prev + 1) % SLIDES.length)}
        aria-label="Next slide"
        className="hidden sm:grid absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/25 bg-[#181b29]/55 hover:bg-[#dc143c] hover:border-[#dc143c] text-white place-items-center backdrop-blur-xs transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Dots */}
      <div className="absolute bottom-5 inset-x-0 z-20 flex items-center justify-center gap-2">
        {SLIDES.map((s, idx) => (
          <button
            key={s.image}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              idx === active ? "w-9 bg-[#dc143c]" : "w-2.5 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
