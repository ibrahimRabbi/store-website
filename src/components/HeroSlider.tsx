"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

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

const ARROW =
  "hidden sm:grid absolute top-1/2 -translate-y-1/2 z-20 w-10 h-10 place-items-center rounded-full border border-white/25 bg-[#181b29]/55 text-white backdrop-blur-xs transition-colors hover:bg-[#dc143c] hover:border-[#dc143c] cursor-pointer";

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);

  const move = (step: number) =>
    setActive((prev) => (prev + step + SLIDES.length) % SLIDES.length);

  // Restarts after each change, so a manual swipe gets the full delay
  useEffect(() => {
    const timer = setTimeout(() => move(1), 5500);
    return () => clearTimeout(timer);
  }, [active]);

  return (
    <section
      className="relative w-full overflow-hidden bg-[#f1f2f5] touch-pan-y"
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const diff = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(diff) > 45) move(diff < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      {/* Slides share one grid cell, so the height follows the images and nothing is cropped */}
      <div className="grid">
        {SLIDES.map((slide, idx) => (
          <Link
            key={slide.image}
            href={slide.cta.href}
            aria-label={slide.cta.label}
            aria-hidden={idx !== active}
            tabIndex={idx === active ? 0 : -1}
            className={`col-start-1 row-start-1 block min-w-0 transition-opacity duration-500 ${
              idx === active ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <img src={slide.image} alt={slide.alt} className="block w-full h-auto" />
          </Link>
        ))}
      </div>

      <button type="button" onClick={() => move(-1)} aria-label="Previous slide" className={`${ARROW} left-4 lg:left-6`}>
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button type="button" onClick={() => move(1)} aria-label="Next slide" className={`${ARROW} right-4 lg:right-6`}>
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-2 sm:bottom-5 inset-x-0 z-20 flex items-center justify-center gap-1.5 sm:gap-2">
        {SLIDES.map((s, idx) => (
          <button
            key={s.image}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-1.5 sm:h-2 rounded-full transition-all cursor-pointer ${
              idx === active ? "w-6 sm:w-9 bg-[#dc143c]" : "w-2 sm:w-2.5 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}