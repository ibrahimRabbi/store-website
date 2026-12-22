"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import ProductCard from "@/components/ProductCard";

const ARROW =
  "hidden sm:grid w-9 h-9 rounded-full border border-[#e7e9ef] bg-white hover:border-[#dc143c] hover:text-[#dc143c] place-items-center shrink-0 cursor-pointer";

export default function LatestShowcase() {
  const [selectedCat, setSelectedCat] = useState<string>("all");
  const barRef = useRef<HTMLDivElement>(null);

  const filteredProducts = useMemo(() => {
    if (selectedCat === "all") return PRODUCTS.slice(0, 8);
    return PRODUCTS.filter((p) => p.categorySlug === selectedCat);
  }, [selectedCat]);

  const activeCategoryObj = CATEGORIES.find((c) => c.slug === selectedCat);
  const pills = [{ slug: "all", name: "ALL" }, ...CATEGORIES];

  function scrollBar(dir: -1 | 1) {
    const bar = barRef.current;
    if (!bar) return;
    bar.scrollBy({ left: dir * bar.clientWidth * 0.7, behavior: "smooth" });
  }

  return (
    <section className="mx-auto w-full max-w-[1400px] px-3 pt-9 sm:px-6 sm:pt-12 lg:px-8 lg:pt-14">
      <div className="mb-4 sm:mb-6">
        <h2 className="font-[family-name:var(--font-poppins)] text-xl sm:text-2xl lg:text-[28px] font-bold tracking-tight text-[#181b29]">
          Discover Our Latest Collection
        </h2>
        <p className="mt-1 max-w-[740px] text-[13.5px] sm:text-[15px] text-[#5a5f72]">
          Explore Sharee, Punjabi, Kameez, Abaya, Borkha, Payjama, Formal Pant, Shirt, Polo &amp;
          T-Shirts—crafted for comfort, style, and everyday confidence.
        </p>
      </div>

      <div className="flex items-center gap-2 mb-4 sm:mb-5">
        <button type="button" onClick={() => scrollBar(-1)} aria-label="Scroll category pills left" className={ARROW}>
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* On phones the row runs to the screen edges, so it is clear it swipes */}
        <div
          ref={barRef}
          role="tablist"
          aria-label="Product categories"
          className="-mx-3 flex min-w-0 flex-1 items-center gap-2 overflow-x-auto overscroll-x-contain no-scrollbar px-3 py-1 sm:mx-0 sm:px-0"
        >
          {pills.map((cat) => {
            const isActive = selectedCat === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={(e) => {
                  setSelectedCat(cat.slug);
                  e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
                }}
                className={`shrink-0 whitespace-nowrap rounded-xl border px-3.5 py-2 text-[13px] sm:text-[13.5px] font-semibold transition-colors cursor-pointer ${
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

        <button type="button" onClick={() => scrollBar(1)} aria-label="Scroll category pills right" className={ARROW}>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mb-4">
        <p className="text-[12.5px] sm:text-[13px] font-medium text-[#5a5f72]">
          Showing <strong className="text-[#181b29]">{filteredProducts.length}</strong>{" "}
          {activeCategoryObj ? `${activeCategoryObj.name} items` : "featured items"}
        </p>
        <Link
          href={selectedCat === "all" ? "/products" : `/products?category=${selectedCat}`}
          className="py-1 text-[13px] sm:text-[13.5px] font-semibold text-[#dc143c] hover:underline underline-offset-4"
        >
          {activeCategoryObj ? `View All ${activeCategoryObj.name} →` : "View All Products →"}
        </Link>
      </div>

      {filteredProducts.length === 0 ? (
        <p className="rounded-2xl border border-[#e7e9ef] bg-[#f8f9fb] p-6 text-center text-[14px] text-[#5a5f72]">
          No products in this category yet. Choose another category.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 *:min-w-0 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}