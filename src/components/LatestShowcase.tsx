"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import ProductCard from "@/components/ProductCard";

export default function LatestShowcase() {
  const [selectedCat, setSelectedCat] = useState<string>("all");
  const barRef = useRef<HTMLDivElement>(null);

  const filteredProducts = useMemo(() => {
    if (selectedCat === "all") return PRODUCTS.slice(0, 8);
    return PRODUCTS.filter((p) => p.categorySlug === selectedCat);
  }, [selectedCat]);

  const activeCategoryObj = CATEGORIES.find((c) => c.slug === selectedCat);

  function scrollBar(dir: -1 | 1) {
    if (!barRef.current) return;
    barRef.current.scrollBy({ left: dir * 240, behavior: "smooth" });
  }

  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-12 sm:pt-14">
      {/* Section Heading matching YesFashionsBD */}
      <div className="mb-6">
        <h2 className="font-[family-name:var(--font-poppins)] text-[22px] sm:text-[28px] font-bold tracking-tight text-[#181b29]">
          Discover Our Latest Collection
        </h2>
        <p className="text-[14.5px] sm:text-[15.5px] text-[#5a5f72] mt-1 max-w-[740px]">
          Explore Sharee, Punjabi, Kameez, Abaya, Borkha, Payjama, Formal Pant, Shirt, Polo &amp;
          T-Shirts—crafted for comfort, style, and everyday confidence.
        </p>
      </div>

      {/* Category Filter Bar matching .yf-cat-bar-outer */}
      <div className="flex items-center gap-2 mb-5">
        <button
          type="button"
          onClick={() => scrollBar(-1)}
          aria-label="Scroll category pills left"
          className="hidden sm:grid w-8 h-8 rounded-full border border-[#e7e9ef] bg-white hover:border-[#dc143c] hover:text-[#dc143c] place-items-center shrink-0 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div
          ref={barRef}
          role="tablist"
          aria-label="Product categories"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 flex-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCat === "all"}
            onClick={() => setSelectedCat("all")}
            className={`px-3.5 py-2 rounded-xl border text-[13.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedCat === "all"
                ? "bg-[#dc143c] border-[#dc143c] text-white"
                : "bg-white border-[#e7e9ef] text-[#181b29] hover:border-[#181b29]"
            }`}
          >
            ALL
          </button>

          {CATEGORIES.map((cat) => {
            const isActive = selectedCat === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCat(cat.slug)}
                className={`px-3.5 py-2 rounded-xl border text-[13.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#dc143c] border-[#dc143c] text-white"
                    : "bg-white border-[#e7e9ef] text-[#181b29] hover:border-[#181b29]"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollBar(1)}
          aria-label="Scroll category pills right"
          className="hidden sm:grid w-8 h-8 rounded-full border border-[#e7e9ef] bg-white hover:border-[#dc143c] hover:text-[#dc143c] place-items-center shrink-0 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* View All Link for Selected Category */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-[13px] font-medium text-[#5a5f72]">
          Showing{" "}
          <strong className="text-[#181b29]">{filteredProducts.length}</strong>{" "}
          {activeCategoryObj ? `${activeCategoryObj.name} items` : "featured items"}
        </p>
        <Link
          href={selectedCat === "all" ? "/products" : `/products?category=${selectedCat}`}
          className="text-[13.5px] font-semibold text-[#dc143c] hover:underline underline-offset-4"
        >
          {activeCategoryObj ? `View All ${activeCategoryObj.name} →` : "View All Products →"}
        </Link>
      </div>

      {/* 4-column Product Grid matching .yf-showcase-grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
