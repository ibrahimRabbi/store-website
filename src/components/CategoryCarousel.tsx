"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";

const ARROW =
  "w-9 h-9 rounded-full border border-[#dfe2ea] bg-white hover:border-[#dc143c] hover:text-[#dc143c] text-[#181b29] grid place-items-center transition-colors cursor-pointer";

export default function CategoryCarousel() {
  const rowRef = useRef<HTMLUListElement>(null);

  function scrollRow(direction: -1 | 1) {
    const row = rowRef.current;
    if (!row) return;
    row.scrollBy({ left: direction * row.clientWidth * 0.75, behavior: "smooth" });
  }

  return (
    <section className="mx-auto w-full max-w-[1400px] px-3 pt-9 sm:px-6 sm:pt-12 lg:px-8">
      <div className="flex items-center gap-3 mb-4 sm:mb-5">
        <h2 className="flex-1 min-w-0 font-[family-name:var(--font-poppins)] text-xl sm:text-2xl lg:text-[28px] font-bold tracking-tight text-[#181b29]">
          Shop by category
        </h2>
        <Link
          href="/products"
          className="shrink-0 py-1 text-[14px] font-semibold text-[#dc143c] hover:underline underline-offset-4"
        >
          View All
        </Link>
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <button type="button" onClick={() => scrollRow(-1)} aria-label="Scroll categories left" className={ARROW}>
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button type="button" onClick={() => scrollRow(1)} aria-label="Scroll categories right" className={ARROW}>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <ul
        ref={rowRef}
        className="flex gap-2.5 sm:gap-4 overflow-x-auto overscroll-x-contain no-scrollbar scroll-smooth snap-x snap-mandatory pb-2"
      >
        {CATEGORIES.map((cat) => (
          <li
            key={cat.slug}
            className="shrink-0 snap-start w-[42%] min-[480px]:w-[30%] sm:w-[23%] lg:w-[18%] xl:w-[15.5%]"
          >
            <Link href={`/products?category=${cat.slug}`} className="group block text-[#181b29]">
              <span className="block aspect-[4/3] rounded-xl sm:rounded-[14px] overflow-hidden bg-[#f1f2f5] border border-[#e7e9ef] group-hover:border-[#dc143c] transition-colors">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </span>
              <span className="mt-2 block truncate text-[13.5px] sm:text-[15px] font-bold group-hover:text-[#dc143c] transition-colors">
                {cat.name}
              </span>
              <span className="block text-[12px] sm:text-[12.5px] text-[#5a5f72]">
                {cat.count} {cat.count === 1 ? "product" : "products"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}