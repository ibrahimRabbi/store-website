"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpDown, Filter, Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, PRODUCTS, getCategoryBySlug } from "@/data/catalog";
import ProductCard from "@/components/ProductCard";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

export default function ProductsBrowser() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeCategorySlug = searchParams.get("category") ?? "all";
  const urlSearch = searchParams.get("search") ?? "";

  const [localSearch, setLocalSearch] = useState(urlSearch);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [selectedSize, setSelectedSize] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(5000);

  const activeCategory =
    activeCategorySlug !== "all" ? getCategoryBySlug(activeCategorySlug) : undefined;

  function selectCategory(slug: string) {
    setSelectedSize("all");
    const params = new URLSearchParams(searchParams.toString());
    if (slug === "all") {
      params.delete("category");
    } else {
      params.set("category", slug);
    }
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products");
  }

  function clearAllFilters() {
    setLocalSearch("");
    setSortBy("featured");
    setSelectedSize("all");
    setMaxPrice(5000);
    router.push("/products");
  }

  const availableSizes = useMemo(() => {
    const base =
      activeCategorySlug === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.categorySlug === activeCategorySlug);
    return Array.from(new Set(base.flatMap((p) => p.sizes)));
  }, [activeCategorySlug]);

  const filteredProducts = useMemo(() => {
    const q = (localSearch || urlSearch).trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (activeCategorySlug !== "all" && p.categorySlug !== activeCategorySlug) return false;
      if (selectedSize !== "all" && !p.sizes.includes(selectedSize)) return false;
      if (p.price > maxPrice) return false;
      if (q) {
        const hay = `${p.title} ${p.categoryName} ${p.fabric} ${p.occasion}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "rating") {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [activeCategorySlug, localSearch, urlSearch, selectedSize, maxPrice, sortBy]);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Breadcrumb */}
      <nav className="text-[13px] text-[#5a5f72] flex items-center gap-2 mb-5">
        <Link href="/" className="hover:text-[#dc143c] transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-[#dc143c] transition-colors">
          Products
        </Link>
        {activeCategory && (
          <>
            <span>/</span>
            <span className="font-semibold text-[#181b29]">{activeCategory.name}</span>
          </>
        )}
      </nav>

      {/* Category Hero Header */}
      <div className="rounded-3xl bg-gradient-to-r from-[#181b29] to-[#3a1220] text-white p-6 sm:p-8 mb-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#dc143c] text-white text-[11.5px] font-bold uppercase tracking-wider mb-2.5">
            {activeCategory ? activeCategory.group : "Full Brand Catalog"}
          </span>
          <h1 className="font-[family-name:var(--font-poppins)] text-[26px] sm:text-[34px] font-bold leading-tight">
            {activeCategory ? `${activeCategory.name} Collection` : "All Clothing Collections"}
          </h1>
          <p className="text-[14.5px] text-white/80 mt-1.5 max-w-[640px]">
            {activeCategory
              ? `${activeCategory.tagline} — Crafted for comfort and delivered across Bangladesh.`
              : "Browse Sharee, Punjabi, Kameez, Abaya, Borkha, Payjama, Formal Pant, Shirt, Polo & T-Shirts."}
          </p>
        </div>

        <div className="bg-white/10 border border-white/15 rounded-2xl px-5 py-3.5 shrink-0">
          <p className="text-[12px] text-white/70 uppercase tracking-wider font-semibold">
            Showing Results
          </p>
          <p className="text-[24px] font-bold text-white leading-tight">
            {filteredProducts.length}{" "}
            <span className="text-[14px] font-medium text-white/80">
              {filteredProducts.length === 1 ? "Product" : "Products"}
            </span>
          </p>
        </div>
      </div>

      {/* Category Pills Row */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-5">
        <button
          type="button"
          onClick={() => selectCategory("all")}
          className={`px-4 py-2 rounded-xl border text-[13.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
            activeCategorySlug === "all"
              ? "bg-[#dc143c] border-[#dc143c] text-white"
              : "bg-white border-[#e7e9ef] text-[#181b29] hover:border-[#dc143c]"
          }`}
        >
          All Categories ({PRODUCTS.length})
        </button>

        {CATEGORIES.map((cat) => {
          const isActive = activeCategorySlug === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => selectCategory(cat.slug)}
              className={`px-4 py-2 rounded-xl border text-[13.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#dc143c] border-[#dc143c] text-white"
                  : "bg-white border-[#e7e9ef] text-[#181b29] hover:border-[#dc143c]"
              }`}
            >
              {cat.name} ({cat.count})
            </button>
          );
        })}
      </div>

      {/* Main Content Layout: Filter Sidebar + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Filter Sidebar */}
        <aside className="lg:col-span-3 space-y-5">
          <div className="p-5 rounded-2xl border border-[#e7e9ef] bg-[#f8f9fb] space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-bold text-[#181b29] inline-flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#dc143c]" />
                <span>Filter Products</span>
              </h2>
              {(activeCategorySlug !== "all" ||
                selectedSize !== "all" ||
                maxPrice < 5000 ||
                localSearch ||
                urlSearch) && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-[12.5px] font-semibold text-[#dc143c] hover:underline cursor-pointer"
                >
                  Reset All
                </button>
              )}
            </div>

            {/* Keyword Filter */}
            <div>
              <label className="block text-[12.5px] font-semibold text-[#181b29] mb-1.5">
                Search within list
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#5a5f72] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Fabric, style, keyword..."
                  className="w-full pl-9 pr-8 py-2 rounded-xl border border-[#e7e9ef] bg-white text-[13.5px] outline-none focus:border-[#dc143c]"
                />
                {localSearch && (
                  <button
                    type="button"
                    onClick={() => setLocalSearch("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5a5f72] hover:text-[#dc143c]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <div className="flex items-center justify-between text-[12.5px] font-semibold text-[#181b29] mb-2">
                <span>Max Price</span>
                <span className="text-[#dc143c]">৳{maxPrice.toLocaleString("en-US")}</span>
              </div>
              <input
                type="range"
                min={500}
                max={5000}
                step={100}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#dc143c] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#5a5f72] mt-1">
                <span>৳500</span>
                <span>৳5,000</span>
              </div>
            </div>

            {/* Size Filter */}
            <div>
              <p className="text-[12.5px] font-semibold text-[#181b29] mb-2">Size</p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedSize("all")}
                  className={`px-2.5 py-1.5 rounded-lg border text-[12px] font-semibold cursor-pointer ${
                    selectedSize === "all"
                      ? "bg-[#181b29] border-[#181b29] text-white"
                      : "bg-white border-[#d3d7e0] text-[#181b29] hover:border-[#dc143c]"
                  }`}
                >
                  All
                </button>
                {availableSizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`px-2.5 py-1.5 rounded-lg border text-[12px] font-semibold cursor-pointer ${
                      selectedSize === sz
                        ? "bg-[#dc143c] border-[#dc143c] text-white"
                        : "bg-white border-[#d3d7e0] text-[#181b29] hover:border-[#dc143c]"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Quick List */}
            <div className="pt-2 border-t border-[#e7e9ef]">
              <p className="text-[12.5px] font-semibold text-[#181b29] mb-2 inline-flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-[#dc143c]" />
                <span>Categories</span>
              </p>
              <ul className="space-y-1">
                {CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <button
                      type="button"
                      onClick={() => selectCategory(cat.slug)}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[13px] transition-colors cursor-pointer ${
                        activeCategorySlug === cat.slug
                          ? "bg-[#fff1f3] text-[#dc143c] font-bold"
                          : "text-[#5a5f72] hover:bg-white hover:text-[#181b29]"
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="text-[11.5px]">{cat.count}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <div className="lg:col-span-9">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-[#e7e9ef]">
            <p className="text-[13.5px] text-[#5a5f72]">
              Displaying <strong className="text-[#181b29]">{filteredProducts.length}</strong>{" "}
              {activeCategory ? activeCategory.name : "clothing"} items
            </p>

            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-[#5a5f72]" />
              <label htmlFor="sortSelect" className="text-[13px] font-medium text-[#5a5f72]">
                Sort by:
              </label>
              <select
                id="sortSelect"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-3 py-1.5 rounded-xl border border-[#e7e9ef] bg-white text-[13.5px] font-semibold text-[#181b29] outline-none focus:border-[#dc143c] cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-[#e7e9ef] bg-[#f8f9fb] p-10 text-center">
              <h3 className="text-[18px] font-bold text-[#181b29]">
                No matching clothing items found
              </h3>
              <p className="text-[14px] text-[#5a5f72] mt-1">
                Try clearing your size or price filters to view all available pieces.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-4 px-5 py-2.5 rounded-xl bg-[#dc143c] hover:bg-[#b81031] text-white text-[14px] font-semibold cursor-pointer"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
