"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";

export default function CategoryCarousel() {
  const rowRef = useRef<HTMLUListElement>(null);

  function scrollRow(direction: -1 | 1) {
    if (!rowRef.current) return;
    const step = Math.max(280, rowRef.current.clientWidth * 0.65);
    rowRef.current.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-10 sm:pt-12">
      {/* Header matching .yfcat-head */}
      <div className="flex items-center gap-3.5 mb-5">
        <h2 className="flex-1 font-[family-name:var(--font-poppins)] text-[22px] sm:text-[28px] font-bold tracking-tight text-[#181b29]">
          Shop by category
        </h2>
        <Link
          href="/products"
          className="text-[14.5px] font-semibold text-[#dc143c] hover:underline underline-offset-4"
        >
          View All
        </Link>
        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollRow(-1)}
            aria-label="Scroll categories left"
            className="w-9 h-9 rounded-full border border-[#dfe2ea] bg-white hover:border-[#dc143c] hover:text-[#dc143c] text-[#181b29] grid place-items-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollRow(1)}
            aria-label="Scroll categories right"
            className="w-9 h-9 rounded-full border border-[#dfe2ea] bg-white hover:border-[#dc143c] hover:text-[#dc143c] text-[#181b29] grid place-items-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Row matching .yfcat-row */}
      <ul
        ref={rowRef}
        className="flex gap-3.5 sm:gap-4.5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2"
      >
        {CATEGORIES.map((cat) => (
          <li
            key={cat.slug}
            className="shrink-0 w-[44%] sm:w-[24%] lg:w-[15.5%] min-w-[148px] snap-start"
          >
            <Link
              href={`/products?category=${cat.slug}`}
              className="group block text-[#181b29]"
            >
              <span className="block aspect-[4/3] rounded-[14px] overflow-hidden bg-[#f1f2f5] border border-[#e7e9ef] group-hover:border-[#dc143c] transition-colors">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </span>
              <span className="mt-2.5 block text-[15px] font-bold text-[#181b29] group-hover:text-[#dc143c] transition-colors">
                {cat.name}
              </span>
              <span className="block text-[12.5px] text-[#5a5f72]">
                {cat.count} {cat.count === 1 ? "product" : "products"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
