"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  LayoutGrid,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import { CATEGORIES, PRODUCTS, formatBDT } from "@/data/catalog";
import { useCart } from "@/context/CartContext";

const ANNOUNCEMENTS = [
  "Cash on Delivery Across Bangladesh • Pay When You Receive",
  "Shop Open Daily: 11AM – 8PM • Gulshan-1, Dhaka",
  "Free Nationwide Delivery on Orders Over ৳5,000",
];

export default function SiteHeader() {
  const router = useRouter();
  const { itemCount, openDrawer } = useCart();

  const [tickerIdx, setTickerIdx] = useState(0);
  const [searchCat, setSearchCat] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [catMenuOpen, setCatMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hidePrimaryNav, setHidePrimaryNav] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const catMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    function handleScroll() {
      setHidePrimaryNav(window.scrollY > 80);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (catMenuRef.current && !catMenuRef.current.contains(e.target as Node)) {
        setCatMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) => {
      const matchesCat = searchCat === "all" || p.categorySlug === searchCat;
      const matchesText =
        p.title.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q);
      return matchesCat && matchesText;
    }).slice(0, 6);
  }, [searchQuery, searchCat]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSearchFocused(false);
    const params = new URLSearchParams();
    if (searchCat !== "all") params.set("category", searchCat);
    if (searchQuery.trim()) params.set("search", searchQuery.trim());
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products");
  }

  return (
    <>
      {/* Top announcement bar (scrolls away naturally) */}
      <div className="w-full bg-[#fff1f3] text-[#181b29] text-[13px] border-b border-[#f9cbd4]/60">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-5 min-h-[38px] flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0 truncate font-medium">
            <span className="inline-block w-2 h-2 rounded-full bg-[#dc143c] mr-2 align-middle" />
            <span>{ANNOUNCEMENTS[tickerIdx]}</span>
          </div>
          <div className="hidden md:flex items-center gap-6 shrink-0">
            <Link
              href="/checkout"
              className="inline-flex items-center gap-1.5 font-medium text-[#181b29] hover:text-[#dc143c] transition-colors"
            >
              <Truck className="w-4 h-4 text-[#dc143c]" />
              <span>Proceed to Order</span>
            </Link>
            <a
              href="tel:+8801767494400"
              className="inline-flex items-center gap-1.5 font-medium text-[#181b29] hover:text-[#dc143c] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#dc143c]" />
              <span>+880 1711-006214</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Header Container (direct child of body so sticky works across the whole page) */}
      <header className="sticky top-0 z-40 w-full bg-white border-b border-[#e7e9ef] shadow-[0_2px_12px_rgba(24,27,41,0.05)]">
        {/* PRIMARY 1ST NAVBAR: Logo + Search + Bag — hides when user scrolls down */}
        <div
          className={`transition-all duration-300 ease-in-out ${
            hidePrimaryNav
              ? "max-h-0 opacity-0 overflow-hidden pointer-events-none"
              : "max-h-[160px] opacity-100"
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-3 sm:px-5 py-2.5 flex items-center justify-between gap-4 lg:gap-8">
            {/* Mobile menu + Uploaded Banglar Alo Shop Logo */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="lg:hidden p-2 -ml-1 rounded-xl border border-[#e7e9ef] text-[#181b29] hover:border-[#dc143c] hover:text-[#dc143c] transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>

              <Link href="/" className="flex items-center shrink-0">
                <img
                  src="/logo.png"
                  alt="Banglar Alo Shop"
                  className="h-11 sm:h-13 w-auto object-contain"
                />
              </Link>
            </div>

            {/* Search Bar matching YesFashionsBD category + input combo */}
            <div ref={searchRef} className="hidden md:block flex-1 max-w-[620px] relative">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center bg-[#f8f9fb] border border-[#e7e9ef] rounded-full overflow-hidden focus-within:border-[#dc143c] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#dc143c]/15 transition-all"
              >
                <select
                  value={searchCat}
                  onChange={(e) => setSearchCat(e.target.value)}
                  aria-label="Filter search by category"
                  className="bg-transparent pl-4 pr-2 py-2.5 text-[13.5px] font-semibold text-[#181b29] border-r border-[#e7e9ef] outline-none cursor-pointer max-w-[155px]"
                >
                  <option value="all">All Categories</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search Sharee, Punjabi, Kameez, Abaya, Shirt..."
                  className="flex-1 bg-transparent px-4 py-2.5 text-[14px] text-[#181b29] placeholder:text-[#5a5f72] outline-none"
                />
                <button
                  type="submit"
                  aria-label="Search products"
                  className="m-1 px-4 py-2 rounded-full bg-[#dc143c] hover:bg-[#b81031] text-white transition-colors inline-flex items-center gap-1.5 text-[13.5px] font-semibold cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span className="hidden xl:inline">Search</span>
                </button>
              </form>

              {/* Live Search Dropdown */}
              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] bg-white border border-[#e7e9ef] rounded-2xl shadow-xl overflow-hidden z-50">
                  {searchResults.length > 0 ? (
                    <div>
                      <div className="divide-y divide-[#e7e9ef]">
                        {searchResults.map((item) => (
                          <Link
                            key={item.id}
                            href={`/product/${item.slug}`}
                            onClick={() => setSearchFocused(false)}
                            className="flex items-center gap-3 p-3 hover:bg-[#fff1f3]/60 transition-colors"
                          >
                            <img
                              src={item.images[0]?.url}
                              alt={item.title}
                              className="w-14 aspect-[4/3] object-cover rounded-lg bg-[#f1f2f5] shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-[13.5px] font-semibold text-[#181b29] truncate">
                                {item.title}
                              </p>
                              <p className="text-[12px] text-[#5a5f72]">{item.categoryName}</p>
                            </div>
                            <span className="text-[14px] font-bold text-[#dc143c] shrink-0">
                              {formatBDT(item.price)}
                            </span>
                          </Link>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="w-full py-2.5 text-center text-[13px] font-semibold text-[#dc143c] bg-[#fff1f3] hover:bg-[#ffe4e8] transition-colors cursor-pointer"
                      >
                        View All Results →
                      </button>
                    </div>
                  ) : (
                    <div className="p-5 text-center">
                      <p className="text-[14px] font-semibold text-[#181b29]">No products found</p>
                      <p className="text-[12.5px] text-[#5a5f72] mt-0.5">
                        Try another keyword like Sharee, Punjabi, Abaya, or Polo.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Actions: Shop CTA + Cart Drawer Button */}
            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/products"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#e7e9ef] text-[13.5px] font-semibold text-[#181b29] hover:border-[#dc143c] hover:text-[#dc143c] transition-colors"
              >
                All Products
              </Link>

              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex items-center gap-2.5 pl-2.5 pr-4 py-1.5 rounded-full bg-[#fff1f3] hover:bg-[#ffe4e8] border border-[#f9cbd4] text-[#181b29] transition-colors cursor-pointer"
                aria-label="Open shopping cart"
              >
                <span className="relative w-8 h-8 rounded-full bg-[#dc143c] text-white grid place-items-center">
                  <ShoppingBag className="w-4 h-4" />
                  {itemCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 min-w-[19px] h-[19px] px-1 rounded-full bg-[#181b29] text-white text-[10.5px] font-bold grid place-items-center">
                      {itemCount}
                    </span>
                  )}
                </span>
                <span className="text-[13.5px] font-semibold">Bag</span>
              </button>
            </div>
          </div>

          {/* Mobile search bar */}
          <div className="md:hidden px-3 pb-3">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center bg-[#f8f9fb] border border-[#e7e9ef] rounded-full overflow-hidden focus-within:border-[#dc143c]"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Sharee, Punjabi, Kameez, Polo..."
                className="flex-1 bg-transparent px-4 py-2 text-[13.5px] text-[#181b29] outline-none"
              />
              <button
                type="submit"
                aria-label="Search"
                className="m-1 p-2 rounded-full bg-[#dc143c] text-white"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* SECONDARY NAVIGATION BAR: Stays visible at top when primary 1st navbar hides on scroll */}
        <nav className="border-t border-[#e7e9ef] bg-white">
          {/* Mobile compact sticky bar when scrolled */}
          <div
            className={`lg:hidden px-3 flex items-center justify-between gap-2 transition-all ${
              hidePrimaryNav ? "h-[48px]" : "hidden"
            }`}
          >
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="p-2 -ml-1 rounded-lg text-[#181b29] hover:text-[#dc143c]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar text-[13px] font-semibold">
              <Link href="/" className="text-[#181b29] hover:text-[#dc143c] whitespace-nowrap">
                Home
              </Link>
              <Link
                href="/products"
                className="text-[#181b29] hover:text-[#dc143c] whitespace-nowrap"
              >
                Shop
              </Link>
              <Link
                href="/reseller"
                className="text-[#dc143c] whitespace-nowrap"
              >
                Reseller
              </Link>
            </div>
            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open shopping cart"
              className="relative p-2 rounded-full bg-[#fff1f3] text-[#dc143c]"
            >
              <ShoppingBag className="w-4 h-4" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#181b29] text-white text-[10px] font-bold grid place-items-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>

          {/* Desktop Secondary Navigation */}
          <div className="hidden lg:flex max-w-[1400px] mx-auto px-5 h-[48px] items-center justify-between gap-4">
            <div className="flex items-center gap-1">
              {/* Categories Mega-Dropdown */}
              <div ref={catMenuRef} className="relative mr-3">
                <button
                  type="button"
                  onClick={() => setCatMenuOpen((o) => !o)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#181b29] hover:bg-[#dc143c] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
                >
                  <LayoutGrid className="w-4 h-4" />
                  <span>Categories</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${catMenuOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {catMenuOpen && (
                  <div className="absolute left-0 top-[calc(100%+8px)] w-[540px] bg-white border border-[#e7e9ef] rounded-2xl shadow-2xl p-4 z-50">
                    <div className="grid grid-cols-2 gap-2">
                      {CATEGORIES.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/products?category=${cat.slug}`}
                          onClick={() => setCatMenuOpen(false)}
                          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#fff1f3] transition-colors group"
                        >
                          <img
                            src={cat.image}
                            alt={cat.name}
                            className="w-12 aspect-[4/3] rounded-lg object-cover bg-[#f1f2f5] shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-[14px] font-semibold text-[#181b29] group-hover:text-[#dc143c] transition-colors">
                              {cat.name}
                            </p>
                            <p className="text-[11.5px] text-[#5a5f72] truncate">
                              {cat.count} products • {cat.group}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-[#e7e9ef] flex items-center justify-between">
                      <span className="text-[12.5px] text-[#5a5f72]">
                        Explore our full Bangladeshi collection
                      </span>
                      <Link
                        href="/products"
                        onClick={() => setCatMenuOpen(false)}
                        className="text-[13px] font-semibold text-[#dc143c] hover:underline"
                      >
                        See all products →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/"
                className="px-3 py-1.5 rounded-lg text-[14px] font-semibold text-[#181b29] hover:text-[#dc143c] hover:bg-[#fff1f3]/70 transition-colors"
              >
                Home
              </Link>
              <Link
                href="/products"
                className="px-3 py-1.5 rounded-lg text-[14px] font-semibold text-[#181b29] hover:text-[#dc143c] hover:bg-[#fff1f3]/70 transition-colors"
              >
                Shop
              </Link>
              {["sharee", "punjabi", "kameez", "abaya", "borkha", "formal-pant", "shirt", "polo", "t-shirt"].map(
                (slug) => {
                  const cat = CATEGORIES.find((c) => c.slug === slug);
                  if (!cat) return null;
                  return (
                    <Link
                      key={cat.slug}
                      href={`/products?category=${cat.slug}`}
                      className="px-2.5 py-1.5 rounded-lg text-[13.5px] font-medium text-[#5a5f72] hover:text-[#dc143c] hover:bg-[#fff1f3]/70 transition-colors whitespace-nowrap"
                    >
                      {cat.name}
                    </Link>
                  );
                }
              )}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/reseller"
                className="px-3 py-1 rounded-full bg-[#fff1f3] border border-[#f9cbd4] text-[12.5px] font-bold text-[#dc143c] hover:bg-[#dc143c] hover:text-white transition-colors whitespace-nowrap"
              >
                Reseller / Dropshipping
              </Link>
              {hidePrimaryNav && (
                <button
                  type="button"
                  onClick={openDrawer}
                  aria-label="Open shopping cart"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#181b29] hover:bg-[#dc143c] text-white text-[12.5px] font-bold transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Bag ({itemCount})</span>
                </button>
              )}
              <Link
                href="/checkout"
                className="text-[13px] font-semibold text-[#181b29] hover:text-[#dc143c] whitespace-nowrap"
              >
                Order Checkout →
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#181b29]/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-[300px] max-w-[85vw] bg-white h-full overflow-y-auto p-5 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-[#e7e9ef]">
              <img
                src="/logo.png"
                alt="Banglar Alo Shop"
                className="h-10 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-[#5a5f72] hover:text-[#dc143c]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-1">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl font-semibold text-[#181b29] hover:bg-[#fff1f3] hover:text-[#dc143c]"
              >
                Home
              </Link>
              <Link
                href="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl font-semibold text-[#181b29] hover:bg-[#fff1f3] hover:text-[#dc143c]"
              >
                All Products
              </Link>
              <Link
                href="/reseller"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl font-semibold text-[#181b29] hover:bg-[#fff1f3] hover:text-[#dc143c]"
              >
                Become a Reseller (Dropshipping)
              </Link>
              <Link
                href="/checkout"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl font-semibold text-[#dc143c] bg-[#fff1f3]"
              >
                Proceed to Order / Checkout
              </Link>
            </div>

            <div className="pt-3 border-t border-[#e7e9ef]">
              <p className="px-3 text-[11.5px] font-bold uppercase tracking-wider text-[#5a5f72] mb-2">
                Clothing Categories
              </p>
              <div className="space-y-1">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/products?category=${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-[14px] font-medium text-[#181b29] hover:bg-[#fff1f3] hover:text-[#dc143c]"
                  >
                    <span>{cat.name}</span>
                    <span className="text-[12px] text-[#5a5f72]">{cat.count}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
